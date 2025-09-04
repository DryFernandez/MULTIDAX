import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';

const NotepadScreen = ({ navigation }) => {
  const [notes, setNotes] = useState([]);
  const [selectedNote, setSelectedNote] = useState(null);
  const [noteContent, setNoteContent] = useState('');
  const [noteTitle, setNoteTitle] = useState('');
  const [isEditing, setIsEditing] = useState(false);

  const openDrawer = () => {
    navigation.openDrawer();
  };

  useEffect(() => {
    loadNotes();
  }, []);

  const loadNotes = async () => {
    try {
      const savedNotes = await AsyncStorage.getItem('notes');
      if (savedNotes) {
        setNotes(JSON.parse(savedNotes));
      }
    } catch (error) {
      console.error('Error loading notes:', error);
    }
  };

  const saveNotes = async (notesToSave) => {
    try {
      await AsyncStorage.setItem('notes', JSON.stringify(notesToSave));
    } catch (error) {
      console.error('Error saving notes:', error);
    }
  };

  const createNewNote = () => {
    setSelectedNote(null);
    setNoteTitle('');
    setNoteContent('');
    setIsEditing(true);
  };

  const saveNote = () => {
    if (!noteTitle.trim() && !noteContent.trim()) {
      Alert.alert('Error', 'Please enter a title or content for the note');
      return;
    }

    const newNote = {
      id: selectedNote ? selectedNote.id : Date.now().toString(),
      title: noteTitle.trim() || 'Untitled Note',
      content: noteContent,
      lastModified: new Date().toISOString(),
    };

    let updatedNotes;
    if (selectedNote) {
      updatedNotes = notes.map(note => 
        note.id === selectedNote.id ? newNote : note
      );
    } else {
      updatedNotes = [newNote, ...notes];
    }

    setNotes(updatedNotes);
    saveNotes(updatedNotes);
    setSelectedNote(newNote);
    setIsEditing(false);
    Alert.alert('Success', 'Note saved successfully');
  };

  const deleteNote = () => {
    if (!selectedNote) return;

    Alert.alert(
      'Delete Note',
      'Are you sure you want to delete this note?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            const updatedNotes = notes.filter(note => note.id !== selectedNote.id);
            setNotes(updatedNotes);
            saveNotes(updatedNotes);
            setSelectedNote(null);
            setNoteTitle('');
            setNoteContent('');
            setIsEditing(false);
          },
        },
      ]
    );
  };

  const selectNote = (note) => {
    setSelectedNote(note);
    setNoteTitle(note.title);
    setNoteContent(note.content);
    setIsEditing(false);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      {/* Header */}
      <View className="bg-white px-6 py-4 flex-row items-center justify-between shadow-sm">
        <TouchableOpacity onPress={openDrawer} className="p-2 -ml-2">
          <Text className="text-2xl">☰</Text>
        </TouchableOpacity>
        <Text className="text-lg font-semibold text-gray-900">Notepad</Text>
        <TouchableOpacity onPress={createNewNote} className="p-2">
          <Text className="text-blue-600 text-lg">✚</Text>
        </TouchableOpacity>
      </View>

      <View className="flex-1 flex-row">
        {/* Notes List */}
        <View className="w-1/3 bg-white border-r border-gray-200">
          <View className="p-4 border-b border-gray-200">
            <Text className="text-sm font-medium text-gray-700">
              {notes.length} Notes
            </Text>
          </View>
          <ScrollView className="flex-1">
            {notes.map((note) => (
              <TouchableOpacity
                key={note.id}
                onPress={() => selectNote(note)}
                className={`p-4 border-b border-gray-100 ${
                  selectedNote?.id === note.id ? 'bg-blue-50' : ''
                }`}
              >
                <Text className="text-gray-900 font-medium mb-1" numberOfLines={1}>
                  {note.title}
                </Text>
                <Text className="text-gray-500 text-sm mb-2" numberOfLines={2}>
                  {note.content}
                </Text>
                <Text className="text-gray-400 text-xs">
                  {formatDate(note.lastModified)}
                </Text>
              </TouchableOpacity>
            ))}
            {notes.length === 0 && (
              <View className="p-8 items-center">
                <Text className="text-gray-500 text-center">
                  No notes yet.{'\n'}Tap + to create your first note.
                </Text>
              </View>
            )}
          </ScrollView>
        </View>

        {/* Note Editor */}
        <View className="flex-1 bg-white">
          {selectedNote || isEditing ? (
            <View className="flex-1">
              {/* Editor Header */}
              <View className="p-4 border-b border-gray-200 flex-row items-center justify-between">
                <Text className="text-sm text-gray-500">
                  {selectedNote ? `Modified: ${formatDate(selectedNote.lastModified)}` : 'New Note'}
                </Text>
                <View className="flex-row">
                  {selectedNote && (
                    <TouchableOpacity onPress={deleteNote} className="mr-4">
                      <Text className="text-red-600 text-sm">🗑️ Delete</Text>
                    </TouchableOpacity>
                  )}
                  <TouchableOpacity
                    onPress={() => setIsEditing(!isEditing)}
                    className="mr-4"
                  >
                    <Text className="text-blue-600 text-sm">
                      {isEditing ? '👁️ View' : '✏️ Edit'}
                    </Text>
                  </TouchableOpacity>
                  {isEditing && (
                    <TouchableOpacity onPress={saveNote}>
                      <Text className="text-green-600 text-sm">💾 Save</Text>
                    </TouchableOpacity>
                  )}
                </View>
              </View>

              {/* Title Input */}
              <View className="p-4 border-b border-gray-200">
                <TextInput
                  value={noteTitle}
                  onChangeText={setNoteTitle}
                  placeholder="Note title..."
                  className="text-xl font-semibold text-gray-900"
                  editable={isEditing}
                />
              </View>

              {/* Content Input */}
              <View className="flex-1 p-4">
                <TextInput
                  value={noteContent}
                  onChangeText={setNoteContent}
                  placeholder="Start writing your note..."
                  multiline
                  textAlignVertical="top"
                  className="flex-1 text-base text-gray-900"
                  editable={isEditing}
                />
              </View>
            </View>
          ) : (
            <View className="flex-1 items-center justify-center">
              <Text className="text-gray-500 text-lg mb-4">📝</Text>
              <Text className="text-gray-500 text-center">
                Select a note to view or{'\n'}create a new one
              </Text>
            </View>
          )}
        </View>
      </View>
    </SafeAreaView>
  );
};

export default NotepadScreen;
