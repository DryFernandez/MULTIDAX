import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';

const TaskScreen = ({ navigation }) => {
  const [tasks, setTasks] = useState([]);
  const [newTaskText, setNewTaskText] = useState('');
  const [filter, setFilter] = useState('all'); // all, pending, completed

  const openDrawer = () => {
    navigation.openDrawer();
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    try {
      const savedTasks = await AsyncStorage.getItem('tasks');
      if (savedTasks) {
        setTasks(JSON.parse(savedTasks));
      }
    } catch (error) {
      console.error('Error loading tasks:', error);
    }
  };

  const saveTasks = async (tasksToSave) => {
    try {
      await AsyncStorage.setItem('tasks', JSON.stringify(tasksToSave));
    } catch (error) {
      console.error('Error saving tasks:', error);
    }
  };

  const addTask = () => {
    if (!newTaskText.trim()) {
      Alert.alert('Error', 'Please enter a task description');
      return;
    }

    const newTask = {
      id: Date.now().toString(),
      text: newTaskText.trim(),
      completed: false,
      createdAt: new Date().toISOString(),
      priority: 'medium', // low, medium, high
    };

    const updatedTasks = [newTask, ...tasks];
    setTasks(updatedTasks);
    saveTasks(updatedTasks);
    setNewTaskText('');
  };

  const toggleTask = (taskId) => {
    const updatedTasks = tasks.map(task =>
      task.id === taskId ? { ...task, completed: !task.completed } : task
    );
    setTasks(updatedTasks);
    saveTasks(updatedTasks);
  };

  const deleteTask = (taskId) => {
    Alert.alert(
      'Delete Task',
      'Are you sure you want to delete this task?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            const updatedTasks = tasks.filter(task => task.id !== taskId);
            setTasks(updatedTasks);
            saveTasks(updatedTasks);
          },
        },
      ]
    );
  };

  const setPriority = (taskId, priority) => {
    const updatedTasks = tasks.map(task =>
      task.id === taskId ? { ...task, priority } : task
    );
    setTasks(updatedTasks);
    saveTasks(updatedTasks);
  };

  const getFilteredTasks = () => {
    switch (filter) {
      case 'pending':
        return tasks.filter(task => !task.completed);
      case 'completed':
        return tasks.filter(task => task.completed);
      default:
        return tasks;
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return 'bg-red-500';
      case 'medium':
        return 'bg-yellow-500';
      case 'low':
        return 'bg-green-500';
      default:
        return 'bg-gray-500';
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString();
  };

  const filteredTasks = getFilteredTasks();
  const completedCount = tasks.filter(task => task.completed).length;
  const pendingCount = tasks.filter(task => !task.completed).length;

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      {/* Header */}
      <View className="bg-white px-6 py-4 flex-row items-center justify-between shadow-sm">
        <TouchableOpacity onPress={openDrawer} className="p-2 -ml-2">
          <Text className="text-2xl">☰</Text>
        </TouchableOpacity>
        <Text className="text-lg font-semibold text-gray-900">Tasks</Text>
        <View className="w-8" />
      </View>

      {/* Stats */}
      <View className="bg-white mx-4 mt-4 rounded-lg p-4 shadow-sm">
        <View className="flex-row justify-between">
          <View className="items-center">
            <Text className="text-2xl font-bold text-blue-600">{tasks.length}</Text>
            <Text className="text-gray-600 text-sm">Total</Text>
          </View>
          <View className="items-center">
            <Text className="text-2xl font-bold text-orange-600">{pendingCount}</Text>
            <Text className="text-gray-600 text-sm">Pending</Text>
          </View>
          <View className="items-center">
            <Text className="text-2xl font-bold text-green-600">{completedCount}</Text>
            <Text className="text-gray-600 text-sm">Completed</Text>
          </View>
        </View>
      </View>

      {/* Add Task */}
      <View className="bg-white mx-4 mt-4 rounded-lg p-4 shadow-sm">
        <View className="flex-row">
          <TextInput
            value={newTaskText}
            onChangeText={setNewTaskText}
            placeholder="Add a new task..."
            className="flex-1 border border-gray-300 rounded-lg px-3 py-2 mr-2"
            onSubmitEditing={addTask}
          />
          <TouchableOpacity
            onPress={addTask}
            className="bg-blue-600 rounded-lg px-4 py-2 justify-center"
          >
            <Text className="text-white font-semibold">Add</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Filter Tabs */}
      <View className="flex-row mx-4 mt-4">
        {['all', 'pending', 'completed'].map((filterType) => (
          <TouchableOpacity
            key={filterType}
            onPress={() => setFilter(filterType)}
            className={`flex-1 py-2 rounded-lg mr-2 ${
              filter === filterType ? 'bg-blue-600' : 'bg-white'
            }`}
          >
            <Text className={`text-center font-medium capitalize ${
              filter === filterType ? 'text-white' : 'text-gray-700'
            }`}>
              {filterType}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Task List */}
      <ScrollView className="flex-1 mx-4 mt-4">
        {filteredTasks.map((task) => (
          <View key={task.id} className="bg-white rounded-lg p-4 mb-2 shadow-sm">
            <View className="flex-row items-start">
              {/* Priority Indicator */}
              <View className={`w-3 h-3 rounded-full mt-1 mr-3 ${getPriorityColor(task.priority)}`} />
              
              {/* Checkbox */}
              <TouchableOpacity
                onPress={() => toggleTask(task.id)}
                className="mr-3 mt-1"
              >
                <View className={`w-5 h-5 border-2 rounded ${
                  task.completed 
                    ? 'bg-green-600 border-green-600' 
                    : 'border-gray-300'
                } items-center justify-center`}>
                  {task.completed && (
                    <Text className="text-white text-xs">✓</Text>
                  )}
                </View>
              </TouchableOpacity>

              {/* Task Content */}
              <View className="flex-1">
                <Text className={`text-base ${
                  task.completed 
                    ? 'text-gray-500 line-through' 
                    : 'text-gray-900'
                }`}>
                  {task.text}
                </Text>
                <Text className="text-gray-500 text-xs mt-1">
                  Created: {formatDate(task.createdAt)}
                </Text>
              </View>

              {/* Actions */}
              <View className="flex-row">
                {/* Priority Selector */}
                <View className="flex-row mr-2">
                  {['low', 'medium', 'high'].map((priority) => (
                    <TouchableOpacity
                      key={priority}
                      onPress={() => setPriority(task.id, priority)}
                      className={`w-6 h-6 rounded mr-1 ${getPriorityColor(priority)} ${
                        task.priority === priority ? 'opacity-100' : 'opacity-30'
                      }`}
                    />
                  ))}
                </View>

                {/* Delete Button */}
                <TouchableOpacity
                  onPress={() => deleteTask(task.id)}
                  className="p-1"
                >
                  <Text className="text-red-600">🗑️</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        ))}

        {filteredTasks.length === 0 && (
          <View className="bg-white rounded-lg p-8 items-center">
            <Text className="text-gray-500 text-lg mb-2">📋</Text>
            <Text className="text-gray-500 text-center">
              {filter === 'all' && 'No tasks yet. Add your first task above!'}
              {filter === 'pending' && 'No pending tasks!'}
              {filter === 'completed' && 'No completed tasks yet.'}
            </Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

export default TaskScreen;
