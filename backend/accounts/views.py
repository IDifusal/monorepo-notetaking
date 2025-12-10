from rest_framework import status, generics
from rest_framework.decorators import api_view, permission_classes, throttle_classes
from rest_framework.response import Response
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.throttling import AnonRateThrottle
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework_simplejwt.views import TokenRefreshView
from django.contrib.auth import authenticate
from django.contrib.auth.models import User
import logging
from drf_yasg.utils import swagger_auto_schema
from drf_yasg import openapi
from .serializers import UserRegistrationSerializer, UserSerializer

logger = logging.getLogger(__name__)


def get_tokens_for_user(user):
    refresh = RefreshToken.for_user(user)
    return {
        'refresh': str(refresh),
        'access': str(refresh.access_token),
    }


class AuthThrottle(AnonRateThrottle):
    scope = 'auth'

@swagger_auto_schema(
    method='post',
    request_body=UserRegistrationSerializer,
    responses={
        201: openapi.Response('User registered successfully', UserSerializer),
        400: 'Validation error'
    },
    tags=['Authentication']
)
@api_view(['POST'])
@permission_classes([AllowAny])
@throttle_classes([AuthThrottle])
def register_view(request):
    email = request.data.get('email', '')
    serializer = UserRegistrationSerializer(data=request.data)
    if serializer.is_valid():
        try:
            user = serializer.save()
            tokens = get_tokens_for_user(user)
            
            logger.info(f'User registration successful: {user.email}', extra={
                'user_id': user.id,
                'email': user.email,
                'ip_address': request.META.get('REMOTE_ADDR'),
            })
            
            response = Response({
                'user': UserSerializer(user).data,
                'message': 'Registration successful'
            }, status=status.HTTP_201_CREATED)
            
            response.set_cookie(
                'access_token',
                tokens['access'],
                httponly=True,
                samesite='Lax',
                secure=False,
                max_age=15 * 60
            )
            response.set_cookie(
                'refresh_token',
                tokens['refresh'],
                httponly=True,
                samesite='Lax',
                secure=False,
                max_age=7 * 24 * 60 * 60
            )
            
            return response
        except Exception as e:
            logger.error(f'User registration failed: {str(e)}', extra={
                'email': email,
                'ip_address': request.META.get('REMOTE_ADDR'),
            })
            raise
    else:
        logger.warning(f'User registration validation failed: {email}', extra={
            'email': email,
            'errors': serializer.errors,
            'ip_address': request.META.get('REMOTE_ADDR'),
        })
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@swagger_auto_schema(
    method='post',
    request_body=openapi.Schema(
        type=openapi.TYPE_OBJECT,
        required=['email', 'password'],
        properties={
            'email': openapi.Schema(type=openapi.TYPE_STRING, format=openapi.FORMAT_EMAIL),
            'password': openapi.Schema(type=openapi.TYPE_STRING, format=openapi.FORMAT_PASSWORD)
        }
    ),
    responses={
        200: openapi.Response('Login successful', UserSerializer),
        400: 'Missing credentials',
        401: 'Invalid credentials'
    },
    tags=['Authentication']
)
@api_view(['POST'])
@permission_classes([AllowAny])
@throttle_classes([AuthThrottle])
def login_view(request):
    email = request.data.get('email')
    password = request.data.get('password')
    ip_address = request.META.get('REMOTE_ADDR')
    
    if email is None or password is None:
        logger.warning(f'Login attempt with missing credentials', extra={
            'email': email or 'N/A',
            'ip_address': ip_address,
        })
        return Response(
            {'error': 'Please provide both email and password'},
            status=status.HTTP_400_BAD_REQUEST
        )
    
    try:
        user = User.objects.get(email=email)
        authenticated_user = authenticate(username=user.username, password=password)
    except User.DoesNotExist:
        authenticated_user = None
    
    if authenticated_user is None:
        logger.warning(f'Failed login attempt', extra={
            'email': email,
            'ip_address': ip_address,
        })
        return Response(
            {'error': 'Invalid credentials'},
            status=status.HTTP_401_UNAUTHORIZED
        )
    
    tokens = get_tokens_for_user(authenticated_user)
    
    logger.info(f'User login successful: {authenticated_user.email}', extra={
        'user_id': authenticated_user.id,
        'email': authenticated_user.email,
        'ip_address': ip_address,
    })
    
    response = Response({
        'user': UserSerializer(authenticated_user).data,
        'message': 'Login successful'
    }, status=status.HTTP_200_OK)
    
    response.set_cookie(
        'access_token',
        tokens['access'],
        httponly=True,
        samesite='Lax',
        secure=False,
        max_age=15 * 60
    )
    response.set_cookie(
        'refresh_token',
        tokens['refresh'],
        httponly=True,
        samesite='Lax',
        secure=False,
        max_age=7 * 24 * 60 * 60
    )
    
    return response


@swagger_auto_schema(
    method='post',
    responses={
        200: 'Logout successful'
    },
    tags=['Authentication']
)
@api_view(['POST'])
@permission_classes([IsAuthenticated])
def logout_view(request):
    try:
        refresh_token = request.COOKIES.get('refresh_token')
        if refresh_token:
            from rest_framework_simplejwt.token_blacklist.models import OutstandingToken, BlacklistedToken
            from rest_framework_simplejwt.utils import aware_utcnow
            token = RefreshToken(refresh_token)
            jti = token.get('jti')
            OutstandingToken.objects.filter(jti=jti).update(blacklisted_at=aware_utcnow())
            BlacklistedToken.objects.get_or_create(token__jti=jti)
    except Exception as e:
        pass
    
    response = Response({'message': 'Logout successful'}, status=status.HTTP_200_OK)
    response.delete_cookie('access_token')
    response.delete_cookie('refresh_token')
    return response


@swagger_auto_schema(
    method='get',
    responses={
        200: openapi.Response('Current user information', UserSerializer)
    },
    tags=['Authentication']
)
@api_view(['GET'])
@permission_classes([IsAuthenticated])
def me_view(request):
    serializer = UserSerializer(request.user)
    return Response(serializer.data, status=status.HTTP_200_OK)


class TokenRefreshViewHidden(TokenRefreshView):
    @swagger_auto_schema(auto_schema=None)
    def post(self, request, *args, **kwargs):
        return super().post(request, *args, **kwargs)
