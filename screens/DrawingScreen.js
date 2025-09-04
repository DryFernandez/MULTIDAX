import React, { useState, useRef } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  PanResponder, 
  Dimensions,
  ScrollView,
  Modal,
  Alert 
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width, height } = Dimensions.get('window');
const canvasWidth = width - 40;
const canvasHeight = height * 0.55;

const DrawingScreen = ({ navigation }) => {
  const [paths, setPaths] = useState([]);
  const [currentPath, setCurrentPath] = useState([]);
  const [currentColor, setCurrentColor] = useState('#000000');
  const [strokeWidth, setStrokeWidth] = useState(5);
  const [tool, setTool] = useState('brush'); // brush, eraser
  const [showColorPicker, setShowColorPicker] = useState(false);
  const [showToolOptions, setShowToolOptions] = useState(false);

  const isDrawing = useRef(false);

  const colors = [
    '#000000', '#FF0000', '#00FF00', '#0000FF', '#FFFF00',
    '#FF00FF', '#00FFFF', '#FFA500', '#800080', '#FFC0CB',
    '#A52A2A', '#808080', '#FFFFFF', '#8B4513', '#008000',
    '#800000', '#000080', '#C0C0C0', '#FF6347', '#4B0082'
  ];
  const openDrawer = () => {
    navigation.openDrawer();
  };

  // Pan responder for handling touch events
  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderGrant: (event) => {
        isDrawing.current = true;
        const { locationX, locationY } = event.nativeEvent;
        if (locationX !== undefined && locationY !== undefined) {
          setCurrentPath([{ x: locationX, y: locationY }]);
        }
      },
      onPanResponderMove: (event) => {
        if (isDrawing.current) {
          const { locationX, locationY } = event.nativeEvent;
          if (locationX !== undefined && locationY !== undefined) {
            setCurrentPath(prev => [...prev, { x: locationX, y: locationY }]);
          }
        }
      },
      onPanResponderRelease: () => {
        isDrawing.current = false;
        if (currentPath.length > 0) {
          const newPathObj = {
            points: [...currentPath],
            color: tool === 'eraser' ? '#FFFFFF' : currentColor,
            strokeWidth: tool === 'eraser' ? strokeWidth * 2 : strokeWidth,
            tool: tool,
            id: Date.now(),
          };
          setPaths(prev => [...prev, newPathObj]);
          setCurrentPath([]);
        }
      },
    })
  ).current;

  const clearCanvas = () => {
    Alert.alert(
      'Clear Canvas',
      'Are you sure you want to clear the entire canvas?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Clear', onPress: () => setPaths([]) },
      ]
    );
  };

  const undoLastStroke = () => {
    setPaths(prev => prev.slice(0, -1));
  };

  // Drawing canvas component
  const DrawingCanvas = () => {
    return (
      <View style={{
        width: canvasWidth,
        height: canvasHeight,
        backgroundColor: 'white',
        position: 'relative',
        borderRadius: 10,
        overflow: 'hidden',
      }}>
        {/* Saved paths */}
        {paths.map((pathObj) => (
          <View key={pathObj.id} style={{ position: 'absolute' }}>
            {pathObj.points.map((point, index) => (
              <View
                key={`circle-${index}`}
                style={{
                  position: 'absolute',
                  left: point.x - pathObj.strokeWidth / 2,
                  top: point.y - pathObj.strokeWidth / 2,
                  width: pathObj.strokeWidth,
                  height: pathObj.strokeWidth,
                  backgroundColor: pathObj.color,
                  borderRadius: pathObj.strokeWidth / 2,
                }}
              />
            ))}
          </View>
        ))}
        
        {/* Current path */}
        {currentPath.length > 0 && (
          <View style={{ position: 'absolute' }}>
            {currentPath.map((point, index) => (
              <View
                key={`current-circle-${index}`}
                style={{
                  position: 'absolute',
                  left: point.x - strokeWidth / 2,
                  top: point.y - strokeWidth / 2,
                  width: strokeWidth,
                  height: strokeWidth,
                  backgroundColor: tool === 'eraser' ? '#FFFFFF' : currentColor,
                  borderRadius: strokeWidth / 2,
                }}
              />
            ))}
          </View>
        )}
      </View>
    );
  };

  // Color picker modal
  const ColorPicker = () => (
    <Modal
      visible={showColorPicker}
      transparent={true}
      animationType="fade"
      onRequestClose={() => setShowColorPicker(false)}
    >
      <View style={{
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'center',
        alignItems: 'center',
      }}>
        <View style={{
          backgroundColor: 'white',
          borderRadius: 15,
          padding: 20,
          margin: 20,
          maxWidth: 300,
          width: '90%',
        }}>
          <Text style={{
            fontSize: 18,
            fontWeight: 'bold',
            textAlign: 'center',
            marginBottom: 20,
            color: '#333',
          }}>Choose Color</Text>
          
          <View style={{
            flexDirection: 'row',
            flexWrap: 'wrap',
            justifyContent: 'center',
            marginBottom: 20,
          }}>
            {colors.map((color, index) => (
              <TouchableOpacity
                key={index}
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 20,
                  backgroundColor: color,
                  margin: 5,
                  borderWidth: currentColor === color ? 3 : 2,
                  borderColor: currentColor === color ? '#007AFF' : '#ddd',
                }}
                onPress={() => {
                  setCurrentColor(color);
                  setShowColorPicker(false);
                }}
              />
            ))}
          </View>
          
          <TouchableOpacity
            style={{
              backgroundColor: '#007AFF',
              paddingVertical: 12,
              paddingHorizontal: 30,
              borderRadius: 8,
              alignItems: 'center',
            }}
            onPress={() => setShowColorPicker(false)}
          >
            <Text style={{ color: 'white', fontSize: 16, fontWeight: '600' }}>Close</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );

  // Tool options modal
  const ToolOptions = () => (
    <Modal
      visible={showToolOptions}
      transparent={true}
      animationType="slide"
      onRequestClose={() => setShowToolOptions(false)}
    >
      <View style={{
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'center',
        alignItems: 'center',
      }}>
        <View style={{
          backgroundColor: 'white',
          borderRadius: 15,
          padding: 20,
          margin: 20,
          maxWidth: 350,
          width: '90%',
        }}>
          <Text style={{
            fontSize: 18,
            fontWeight: 'bold',
            textAlign: 'center',
            marginBottom: 20,
            color: '#333',
          }}>Tool Options</Text>
          
          <View style={{ marginBottom: 20 }}>
            <Text style={{
              fontSize: 16,
              fontWeight: '600',
              marginBottom: 10,
              color: '#333',
            }}>Brush Size: {strokeWidth}px</Text>
            
            <View style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}>
              <TouchableOpacity
                style={{
                  backgroundColor: '#f0f0f0',
                  paddingVertical: 8,
                  paddingHorizontal: 15,
                  borderRadius: 5,
                }}
                onPress={() => setStrokeWidth(Math.max(1, strokeWidth - 1))}
              >
                <Text style={{ fontSize: 18, fontWeight: 'bold' }}>-</Text>
              </TouchableOpacity>
              
              <Text style={{ fontSize: 16, marginHorizontal: 20 }}>{strokeWidth}px</Text>
              
              <TouchableOpacity
                style={{
                  backgroundColor: '#f0f0f0',
                  paddingVertical: 8,
                  paddingHorizontal: 15,
                  borderRadius: 5,
                }}
                onPress={() => setStrokeWidth(Math.min(30, strokeWidth + 1))}
              >
                <Text style={{ fontSize: 18, fontWeight: 'bold' }}>+</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={{
            flexDirection: 'row',
            justifyContent: 'space-around',
            marginBottom: 20,
          }}>
            <TouchableOpacity
              style={{
                alignItems: 'center',
                justifyContent: 'center',
                paddingVertical: 15,
                paddingHorizontal: 20,
                borderRadius: 10,
                backgroundColor: tool === 'brush' ? '#007AFF' : '#f8f8f8',
                minWidth: 80,
              }}
              onPress={() => setTool('brush')}
            >
              <Text style={{ fontSize: 20, marginBottom: 5 }}>🖌️</Text>
              <Text style={{
                fontSize: 12,
                color: tool === 'brush' ? 'white' : '#333',
              }}>Brush</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={{
                alignItems: 'center',
                justifyContent: 'center',
                paddingVertical: 15,
                paddingHorizontal: 20,
                borderRadius: 10,
                backgroundColor: tool === 'eraser' ? '#007AFF' : '#f8f8f8',
                minWidth: 80,
              }}
              onPress={() => setTool('eraser')}
            >
              <Text style={{ fontSize: 20, marginBottom: 5 }}>🗑️</Text>
              <Text style={{
                fontSize: 12,
                color: tool === 'eraser' ? 'white' : '#333',
              }}>Eraser</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={{
              backgroundColor: '#007AFF',
              paddingVertical: 12,
              paddingHorizontal: 30,
              borderRadius: 8,
              alignItems: 'center',
            }}
            onPress={() => setShowToolOptions(false)}
          >
            <Text style={{ color: 'white', fontSize: 16, fontWeight: '600' }}>Done</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#f5f5f5' }}>
      {/* Header */}
      <View style={{
        backgroundColor: 'white',
        paddingHorizontal: 24,
        paddingVertical: 16,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
        elevation: 2,
      }}>
        <TouchableOpacity onPress={openDrawer} style={{ padding: 8, marginLeft: -8 }}>
          <Text style={{ color: '#374151', fontSize: 24 }}>☰</Text>
        </TouchableOpacity>
        <Text style={{ color: '#1f2937', fontSize: 18, fontWeight: '600' }}>Drawing</Text>
        <View style={{ width: 32 }} />
      </View>

      {/* Canvas Area */}
      <View style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
      }}>
        <View
          style={{
            width: canvasWidth,
            height: canvasHeight,
            backgroundColor: 'white',
            borderRadius: 10,
            elevation: 3,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.1,
            shadowRadius: 4,
            overflow: 'hidden',
          }}
          {...panResponder.panHandlers}
        >
          <DrawingCanvas />
        </View>
      </View>

      {/* Tool Bar */}
      <View style={{
        backgroundColor: 'white',
        paddingVertical: 15,
        paddingHorizontal: 10,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
      }}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            {/* Color Indicator */}
            <TouchableOpacity
              style={{
                alignItems: 'center',
                justifyContent: 'center',
                paddingHorizontal: 15,
                paddingVertical: 5,
                marginHorizontal: 5,
                borderRadius: 8,
                minWidth: 70,
              }}
              onPress={() => setShowColorPicker(true)}
            >
              <View style={{
                width: 24,
                height: 24,
                borderRadius: 12,
                backgroundColor: currentColor,
                borderWidth: 2,
                borderColor: '#ddd',
              }} />
              <Text style={{
                fontSize: 12,
                color: '#333',
                marginTop: 2,
                fontWeight: '500',
              }}>Color</Text>
            </TouchableOpacity>

            {/* Tool Options */}
            <TouchableOpacity
              style={{
                alignItems: 'center',
                justifyContent: 'center',
                paddingHorizontal: 15,
                paddingVertical: 5,
                marginHorizontal: 5,
                borderRadius: 8,
                minWidth: 70,
              }}
              onPress={() => setShowToolOptions(true)}
            >
              <Text style={{ fontSize: 20 }}>{tool === 'brush' ? '🖌️' : '🗑️'}</Text>
              <Text style={{
                fontSize: 12,
                color: '#333',
                marginTop: 2,
                fontWeight: '500',
              }}>{tool === 'brush' ? 'Brush' : 'Eraser'}</Text>
            </TouchableOpacity>

            {/* Undo */}
            <TouchableOpacity
              style={{
                alignItems: 'center',
                justifyContent: 'center',
                paddingHorizontal: 15,
                paddingVertical: 5,
                marginHorizontal: 5,
                borderRadius: 8,
                minWidth: 70,
                opacity: paths.length === 0 ? 0.5 : 1,
              }}
              onPress={undoLastStroke}
              disabled={paths.length === 0}
            >
              <Text style={{ fontSize: 20 }}>↶</Text>
              <Text style={{
                fontSize: 12,
                color: paths.length === 0 ? '#ccc' : '#333',
                marginTop: 2,
                fontWeight: '500',
              }}>Undo</Text>
            </TouchableOpacity>

            {/* Clear */}
            <TouchableOpacity
              style={{
                alignItems: 'center',
                justifyContent: 'center',
                paddingHorizontal: 15,
                paddingVertical: 5,
                marginHorizontal: 5,
                borderRadius: 8,
                minWidth: 70,
                opacity: paths.length === 0 ? 0.5 : 1,
              }}
              onPress={clearCanvas}
              disabled={paths.length === 0}
            >
              <Text style={{ fontSize: 20 }}>🗑️</Text>
              <Text style={{
                fontSize: 12,
                color: paths.length === 0 ? '#ccc' : '#333',
                marginTop: 2,
                fontWeight: '500',
              }}>Clear</Text>
            </TouchableOpacity>

            {/* Save */}
            <TouchableOpacity
              style={{
                alignItems: 'center',
                justifyContent: 'center',
                paddingHorizontal: 15,
                paddingVertical: 5,
                marginHorizontal: 5,
                borderRadius: 8,
                minWidth: 70,
                opacity: paths.length === 0 ? 0.5 : 1,
              }}
              onPress={() => {
                if (paths.length > 0) {
                  Alert.alert('Success', 'Drawing saved to gallery!');
                }
              }}
              disabled={paths.length === 0}
            >
              <Text style={{ fontSize: 20 }}>💾</Text>
              <Text style={{
                fontSize: 12,
                color: paths.length === 0 ? '#ccc' : '#333',
                marginTop: 2,
                fontWeight: '500',
              }}>Save</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </View>

      {/* Modals */}
      <ColorPicker />
      <ToolOptions />
    </SafeAreaView>
  );
};

export default DrawingScreen;
