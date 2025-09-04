import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Alert, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import AsyncStorage from '@react-native-async-storage/async-storage';

const CalendarScreen = ({ navigation }) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [events, setEvents] = useState({});
  const [showAddEvent, setShowAddEvent] = useState(false);
  const [eventTitle, setEventTitle] = useState('');
  const [eventTime, setEventTime] = useState('');

  const openDrawer = () => {
    navigation.openDrawer();
  };

  useEffect(() => {
    loadEvents();
  }, []);

  const loadEvents = async () => {
    try {
      const savedEvents = await AsyncStorage.getItem('calendar_events');
      if (savedEvents) {
        setEvents(JSON.parse(savedEvents));
      }
    } catch (error) {
      console.error('Error loading events:', error);
    }
  };

  const saveEvents = async (eventsToSave) => {
    try {
      await AsyncStorage.setItem('calendar_events', JSON.stringify(eventsToSave));
    } catch (error) {
      console.error('Error saving events:', error);
    }
  };

  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];
    
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }
    
    // Add all days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(new Date(year, month, day));
    }
    
    return days;
  };

  const formatDateKey = (date) => {
    return date.toISOString().split('T')[0];
  };

  const isToday = (date) => {
    const today = new Date();
    return date && 
           date.getDate() === today.getDate() &&
           date.getMonth() === today.getMonth() &&
           date.getFullYear() === today.getFullYear();
  };

  const isSameDay = (date1, date2) => {
    return date1 && date2 &&
           date1.getDate() === date2.getDate() &&
           date1.getMonth() === date2.getMonth() &&
           date1.getFullYear() === date2.getFullYear();
  };

  const hasEvents = (date) => {
    if (!date) return false;
    const dateKey = formatDateKey(date);
    return events[dateKey] && events[dateKey].length > 0;
  };

  const navigateMonth = (direction) => {
    const newDate = new Date(currentDate);
    newDate.setMonth(currentDate.getMonth() + direction);
    setCurrentDate(newDate);
  };

  const addEvent = () => {
    if (!eventTitle.trim()) {
      Alert.alert('Error', 'Please enter an event title');
      return;
    }

    const dateKey = formatDateKey(selectedDate);
    const newEvent = {
      id: Date.now().toString(),
      title: eventTitle.trim(),
      time: eventTime.trim() || 'All day',
      date: dateKey,
    };

    const updatedEvents = {
      ...events,
      [dateKey]: [...(events[dateKey] || []), newEvent],
    };

    setEvents(updatedEvents);
    saveEvents(updatedEvents);
    setEventTitle('');
    setEventTime('');
    setShowAddEvent(false);
    Alert.alert('Success', 'Event added successfully');
  };

  const deleteEvent = (eventId, dateKey) => {
    Alert.alert(
      'Delete Event',
      'Are you sure you want to delete this event?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            const updatedEvents = {
              ...events,
              [dateKey]: events[dateKey].filter(event => event.id !== eventId),
            };
            if (updatedEvents[dateKey].length === 0) {
              delete updatedEvents[dateKey];
            }
            setEvents(updatedEvents);
            saveEvents(updatedEvents);
          },
        },
      ]
    );
  };

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const days = getDaysInMonth(currentDate);
  const selectedDateKey = formatDateKey(selectedDate);
  const selectedDateEvents = events[selectedDateKey] || [];

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      {/* Header */}
      <View className="bg-white px-6 py-4 flex-row items-center justify-between shadow-sm">
        <TouchableOpacity onPress={openDrawer} className="p-2 -ml-2">
          <Text className="text-2xl">☰</Text>
        </TouchableOpacity>
        <Text className="text-lg font-semibold text-gray-900">Calendar</Text>
        <TouchableOpacity 
          onPress={() => setShowAddEvent(true)}
          className="p-2"
        >
          <Text className="text-blue-600 text-lg">✚</Text>
        </TouchableOpacity>
      </View>

      <ScrollView className="flex-1">
        {/* Month Navigation */}
        <View className="bg-white mx-4 mt-4 rounded-lg p-4 shadow-sm">
          <View className="flex-row items-center justify-between mb-4">
            <TouchableOpacity onPress={() => navigateMonth(-1)}>
              <Text className="text-blue-600 text-lg">‹</Text>
            </TouchableOpacity>
            <Text className="text-xl font-semibold text-gray-900">
              {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
            </Text>
            <TouchableOpacity onPress={() => navigateMonth(1)}>
              <Text className="text-blue-600 text-lg">›</Text>
            </TouchableOpacity>
          </View>

          {/* Day Headers */}
          <View className="flex-row">
            {dayNames.map((dayName) => (
              <View key={dayName} className="flex-1 items-center py-2">
                <Text className="text-gray-600 text-sm font-medium">
                  {dayName}
                </Text>
              </View>
            ))}
          </View>

          {/* Calendar Grid */}
          <View className="flex-row flex-wrap">
            {days.map((day, index) => (
              <TouchableOpacity
                key={index}
                onPress={() => day && setSelectedDate(day)}
                className="w-1/7 aspect-square items-center justify-center relative"
                disabled={!day}
              >
                {day && (
                  <>
                    <View className={`w-8 h-8 rounded-full items-center justify-center ${
                      isToday(day) 
                        ? 'bg-blue-600' 
                        : isSameDay(day, selectedDate)
                        ? 'bg-blue-100'
                        : ''
                    }`}>
                      <Text className={`text-sm ${
                        isToday(day) 
                          ? 'text-white font-bold' 
                          : isSameDay(day, selectedDate)
                          ? 'text-blue-600 font-semibold'
                          : 'text-gray-900'
                      }`}>
                        {day.getDate()}
                      </Text>
                    </View>
                    {hasEvents(day) && (
                      <View className="absolute bottom-1 w-1 h-1 bg-red-500 rounded-full" />
                    )}
                  </>
                )}
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Selected Date Events */}
        <View className="bg-white mx-4 mt-4 rounded-lg p-4 shadow-sm">
          <Text className="text-lg font-semibold text-gray-900 mb-4">
            {selectedDate.toLocaleDateString('en-US', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </Text>

          {selectedDateEvents.length > 0 ? (
            selectedDateEvents.map((event) => (
              <View key={event.id} className="flex-row items-center justify-between py-2 border-b border-gray-100">
                <View className="flex-1">
                  <Text className="text-gray-900 font-medium">{event.title}</Text>
                  <Text className="text-gray-500 text-sm">{event.time}</Text>
                </View>
                <TouchableOpacity
                  onPress={() => deleteEvent(event.id, selectedDateKey)}
                  className="p-2"
                >
                  <Text className="text-red-600">🗑️</Text>
                </TouchableOpacity>
              </View>
            ))
          ) : (
            <Text className="text-gray-500 text-center py-4">
              No events for this date
            </Text>
          )}
        </View>

        {/* Add Event Form */}
        {showAddEvent && (
          <View className="bg-white mx-4 mt-4 rounded-lg p-4 shadow-sm">
            <Text className="text-lg font-semibold text-gray-900 mb-4">
              Add Event for {selectedDate.toLocaleDateString()}
            </Text>
            
            <TextInput
              value={eventTitle}
              onChangeText={setEventTitle}
              placeholder="Event title"
              className="border border-gray-300 rounded-lg px-3 py-2 mb-3"
            />
            
            <TextInput
              value={eventTime}
              onChangeText={setEventTime}
              placeholder="Time (optional)"
              className="border border-gray-300 rounded-lg px-3 py-2 mb-4"
            />
            
            <View className="flex-row">
              <TouchableOpacity
                onPress={addEvent}
                className="flex-1 bg-blue-600 rounded-lg py-2 mr-2"
              >
                <Text className="text-white text-center font-semibold">Add Event</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => {
                  setShowAddEvent(false);
                  setEventTitle('');
                  setEventTime('');
                }}
                className="flex-1 bg-gray-300 rounded-lg py-2 ml-2"
              >
                <Text className="text-gray-700 text-center font-semibold">Cancel</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
};

export default CalendarScreen;
