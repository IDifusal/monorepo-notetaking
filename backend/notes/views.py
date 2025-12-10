from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from rest_framework.exceptions import PermissionDenied
from django.db.models import Count
import logging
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


class NoteViewSet(viewsets.ModelViewSet):
    serializer_class = NoteSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        queryset = Note.objects.filter(user=self.request.user)
        category_id = self.request.query_params.get('category', None)
        if category_id:
            queryset = queryset.filter(category_id=category_id)
        return queryset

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
