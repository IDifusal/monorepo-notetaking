from django.test import TestCase
from django.contrib.auth.models import User
from rest_framework.test import APIClient
from rest_framework import status
from .models import Category, Note


class NoteCreationTestCase(TestCase):
    def setUp(self):
        self.client = APIClient()
        self.user = User.objects.create_user(
            username='testuser',
            email='test@example.com',
            password='Test123!@#'
        )
        self.category = Category.objects.create(
            name='Test Category',
            className='test-class'
        )
        self.client.force_authenticate(user=self.user)

    def test_create_note(self):
        response = self.client.post('/api/notes/', {
            'category': self.category.id,
            'content': 'Test note content'
        }, format='json')
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        self.assertEqual(Note.objects.count(), 1)
        note = Note.objects.first()
        self.assertEqual(note.user, self.user)
        self.assertEqual(note.category, self.category)
        self.assertEqual(note.content, 'Test note content')
        self.assertIn('id', response.data)
        self.assertEqual(response.data['content'], 'Test note content')
