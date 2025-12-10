import { create } from 'zustand';

interface Category {
    id: string;
    name: string;
    className: string;
    count: number;
}
interface ContentStore {
    categories: Category[];
    notes: Note[];
}
export interface Note {
    category: string;
    id: string;
    content: string;
    created_at: string;
    updated_at: string;
    className: string;
}

const useContentStore = create<ContentStore>(() => ({
    categories: [
        {
            id: '1',
            name: 'Random Thoughts',
            className: 'thoughts',
            count: 3
        },
        {
            id: '2',
            name: 'School',
            className: 'school',
            count: 2
        },
        {
            id: '3',
            name: 'Personal',
            className: 'personal',
            count: 1
        }
    ],
    notes: [
        {
            category: 'Random Thoughts',
            className: 'thoughts',
            id: '1',
            content: '<h2>This is a note</h2><p>This is a content of the note</p>',
            created_at: '2025-12-10',
            updated_at: '2025-12-10',
        },
        {
            category: 'Random Thoughts',
            className: 'thoughts',
            id: '1',
            content: `
            <h2>A Deep and Contemplative Personal Reflection on the Multifaceted and Ever-Evolving Journey of Life</h2>
            <p>
            Life has been a whirlwind of events and emotions lately. I've been juggling work, personal projects, and relationships, often feeling like there aren't enough hours in the day. It's in these moments that I remind myself of the importance of self-care and mindfulness. Work has been particularly demanding with multiple projects running simultaneously. The satisfaction of completing tasks and achieving milestones is immense, but it also comes with its fair share of stress. I've learned to manage my time better, prioritize tasks, and delegate when necessary. It's a continuous learning process. On the personal front, I've been making a conscious effort to reconnect with friends and family. The pandemic taught me the value of relationships and how crucial it is to nurture them. Regular video calls, meetups, and heartfelt conversations have become a part of my routine. I've also taken up new hobbies to unwind and de-stress. Painting has been a therapeutic outlet, allowing me to express my creativity and emotions. Gardening, too, has brought me closer to nature and provided a sense of accomplishment. Looking ahead, I want to focus more on personal growth and development. Reading books, attending workshops, and learning new skills are on my agenda. It's about finding that balance between work and life, ensuring neither overshadows the other. In essence, this period of reflection has been eye-opening. It's about appreciating the present, learning from the past, and being hopeful for the future. Life is a journey, and I'm determined to make the most of it, one day at a time.
            </p>`,
            created_at: '2025-01-01',
            updated_at: '2025-01-01',
        },
        {
            category: 'School',
            className: 'school',
            id: '2',
            title: 'Note 2',
            content: '<h2>This is a note</h2><p>This is a content of the note</p>',
            created_at: '2025-01-01',
            updated_at: '2025-01-01',
        }
    ],
}));

export default useContentStore;