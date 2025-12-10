from rest_framework.views import exception_handler
from rest_framework import status
from django.conf import settings
import logging

logger = logging.getLogger(__name__)


def custom_exception_handler(exc, context):
    response = exception_handler(exc, context)

    if response is not None:
        custom_response_data = {
            'error': {
                'status_code': response.status_code,
                'message': get_error_message(response.status_code, exc),
            }
        }

        if settings.DEBUG:
            custom_response_data['error']['detail'] = str(exc)
            if hasattr(exc, 'detail'):
                custom_response_data['error']['detail'] = exc.detail

        logger.error(
            f'API Exception: {exc.__class__.__name__}',
            extra={
                'status_code': response.status_code,
                'view': context.get('view').__class__.__name__ if context.get('view') else 'Unknown',
                'request_method': context.get('request').method if context.get('request') else 'Unknown',
                'request_path': context.get('request').path if context.get('request') else 'Unknown',
                'user_id': context.get('request').user.id if context.get('request') and hasattr(context.get('request').user, 'id') else None,
                'ip_address': context.get('request').META.get('REMOTE_ADDR') if context.get('request') else None,
            }
        )

        response.data = custom_response_data

    return response


def get_error_message(status_code, exc):
    if status_code == status.HTTP_400_BAD_REQUEST:
        return 'Bad request. Please check your input data.'
    elif status_code == status.HTTP_401_UNAUTHORIZED:
        return 'Authentication credentials were not provided or are invalid.'
    elif status_code == status.HTTP_403_FORBIDDEN:
        return 'You do not have permission to perform this action.'
    elif status_code == status.HTTP_404_NOT_FOUND:
        return 'The requested resource was not found.'
    elif status_code == status.HTTP_405_METHOD_NOT_ALLOWED:
        return 'This HTTP method is not allowed for this endpoint.'
    elif status_code == status.HTTP_429_TOO_MANY_REQUESTS:
        return 'Too many requests. Please try again later.'
    elif status_code == status.HTTP_500_INTERNAL_SERVER_ERROR:
        return 'An internal server error occurred. Please try again later.'
    else:
        if hasattr(exc, 'detail'):
            if isinstance(exc.detail, dict):
                return 'Validation error occurred.'
            return str(exc.detail)
        return 'An error occurred while processing your request.'
