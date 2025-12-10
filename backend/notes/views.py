from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from rest_framework.exceptions import PermissionDenied
from django.db.models import Count
import logging
from drf_yasg.utils import swagger_auto_schema
from drf_yasg import openapi
from .models import Category, Note
from .serializers import CategorySerializer, NoteSerializer

logger = logging.getLogger(__name__)


class CategoryViewSet(viewsets.ModelViewSet):
    serializer_class = CategorySerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        return Category.objects.all()

    def get_serializer_context(self):
        context = super().get_serializer_context()
        context['request'] = self.request
        return context

    @swagger_auto_schema(auto_schema=None)
    def list(self, request, *args, **kwargs):
        return super().list(request, *args, **kwargs)

    @swagger_auto_schema(auto_schema=None)
    def create(self, request, *args, **kwargs):
        return super().create(request, *args, **kwargs)

    @swagger_auto_schema(auto_schema=None)
    def retrieve(self, request, *args, **kwargs):
        return super().retrieve(request, *args, **kwargs)

    @swagger_auto_schema(auto_schema=None)
    def update(self, request, *args, **kwargs):
        return super().update(request, *args, **kwargs)

    @swagger_auto_schema(auto_schema=None)
    def partial_update(self, request, *args, **kwargs):
        return super().partial_update(request, *args, **kwargs)

    @swagger_auto_schema(auto_schema=None)
    def destroy(self, request, *args, **kwargs):
        return super().destroy(request, *args, **kwargs)


class NoteViewSet(viewsets.ModelViewSet):
    serializer_class = NoteSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        queryset = Note.objects.filter(user=self.request.user)
        category_id = self.request.query_params.get('category', None)
        if category_id:
            queryset = queryset.filter(category_id=category_id)
        return queryset

    @swagger_auto_schema(
        operation_summary='List user notes',
        operation_description='Retrieve a paginated list of notes belonging to the authenticated user. Filter by category using query parameter.',
        manual_parameters=[
            openapi.Parameter('category', openapi.IN_QUERY, description='Filter by category ID', type=openapi.TYPE_INTEGER)
        ],
        tags=['Notes']
    )
    def list(self, request, *args, **kwargs):
        return super().list(request, *args, **kwargs)

    @swagger_auto_schema(
        operation_summary='Create a new note',
        operation_description='Create a new note for the authenticated user',
        tags=['Notes']
    )
    def create(self, request, *args, **kwargs):
        return super().create(request, *args, **kwargs)

    @swagger_auto_schema(
        operation_summary='Retrieve a note',
        operation_description='Get details of a specific note',
        tags=['Notes']
    )
    def retrieve(self, request, *args, **kwargs):
        return super().retrieve(request, *args, **kwargs)

    @swagger_auto_schema(
        operation_summary='Update a note',
        operation_description='Update an existing note (full update)',
        tags=['Notes']
    )
    def update(self, request, *args, **kwargs):
        return super().update(request, *args, **kwargs)

    @swagger_auto_schema(auto_schema=None)
    def destroy(self, request, *args, **kwargs):
        return super().destroy(request, *args, **kwargs)

    def perform_create(self, serializer):
        note = serializer.save(user=self.request.user)
        logger.info(f'Note created: {note.id}', extra={
            'user_id': self.request.user.id,
            'note_id': note.id,
            'ip_address': self.request.META.get('REMOTE_ADDR'),
        })

    def perform_update(self, serializer):
        note = self.get_object()
        if note.user != self.request.user:
            logger.warning(f'Unauthorized note update attempt', extra={
                'user_id': self.request.user.id,
                'note_id': note.id,
                'note_owner_id': note.user.id,
                'ip_address': self.request.META.get('REMOTE_ADDR'),
            })
            raise PermissionDenied("You do not have permission to update this note.")
        serializer.save()
        logger.info(f'Note updated: {note.id}', extra={
            'user_id': self.request.user.id,
            'note_id': note.id,
            'ip_address': self.request.META.get('REMOTE_ADDR'),
        })

    def perform_destroy(self, instance):
        if instance.user != self.request.user:
            logger.warning(f'Unauthorized note deletion attempt', extra={
                'user_id': self.request.user.id,
                'note_id': instance.id,
                'note_owner_id': instance.user.id,
                'ip_address': self.request.META.get('REMOTE_ADDR'),
            })
            raise PermissionDenied("You do not have permission to delete this note.")
        note_id = instance.id
        user_id = instance.user.id
        instance.delete()
        logger.info(f'Note deleted: {note_id}', extra={
            'user_id': user_id,
            'note_id': note_id,
            'ip_address': self.request.META.get('REMOTE_ADDR'),
        })
