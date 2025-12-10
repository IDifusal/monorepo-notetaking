from rest_framework import serializers
from .models import Category, Note


class CategorySerializer(serializers.ModelSerializer):
    count = serializers.SerializerMethodField()

    class Meta:
        model = Category
        fields = ['id', 'name', 'className', 'count']

    def get_count(self, obj):
        request = self.context.get('request')
        if request and request.user.is_authenticated:
            return obj.notes.filter(user=request.user).count()
        return 0


class NoteSerializer(serializers.ModelSerializer):
    category_name = serializers.CharField(source='category.name', read_only=True)
    category_className = serializers.CharField(source='category.className', read_only=True)
    category_id = serializers.IntegerField(source='category.id', read_only=True)

    class Meta:
        model = Note
        fields = ['id', 'category', 'category_id', 'category_name', 'category_className', 'content', 'created_at', 'updated_at']
        read_only_fields = ['id', 'created_at', 'updated_at']
