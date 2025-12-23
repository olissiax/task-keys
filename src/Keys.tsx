import { useState, useEffect, useRef } from 'react';
import { IItem } from './index';

export function Keys(props: { initialData: IItem[]; sorting: 'ASC' | 'DESC' }) {
    const { initialData, sorting } = props;
    const [items, setItems] = useState<IItem[]>(initialData);
    const [editingId, setEditingId] = useState<number | null>(null);
    const [editedName, setEditedName] = useState<string>('');
    const editingItemRef = useRef<HTMLInputElement>(null);

    // Синхронизируем items с initialData
    useEffect(() => {
        setItems(initialData);
    }, [initialData]);

    // Фокус на поле ввода при редактировании
    useEffect(() => {
        if (editingId !== null && editingItemRef.current) {
            editingItemRef.current.focus();
        }
    }, [editingId]);

    // Сортируем элементы
    const sortedItems = [...items].sort((a, b) => {
        return sorting === 'ASC' ? a.id - b.id : b.id - a.id;
    });

    const startEditing = (id: number, name: string) => {
        setEditingId(id);
        setEditedName(name);
    };

    const saveEdit = () => {
        if (editingId !== null) {
            setItems((prevItems) =>
                prevItems.map((item) =>
                    item.id === editingId
                        ? { ...item, name: editedName }
                        : item,
                ),
            );
            setEditingId(null);
        }
    };

    const cancelEdit = () => {
        setEditingId(null);
        setEditedName('');
    };

    const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
        if (event.key === 'Enter') {
            saveEdit();
        } else if (event.key === 'Escape') {
            cancelEdit();
        }
    };

    return (
        <div>
            {sortedItems.map((item) => (
                <div key={item.id}>
                    {editingId === item.id ? (
                        <input
                            ref={editingItemRef}
                            type="text"
                            value={editedName}
                            onChange={(e) => setEditedName(e.target.value)}
                            onKeyDown={handleKeyDown}
                            onBlur={saveEdit}
                        />
                    ) : (
                        <div onClick={() => startEditing(item.id, item.name)}>
                            {item.name}
                        </div>
                    )}
                </div>
            ))}
        </div>
    );
}
