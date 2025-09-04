import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Dimensions,
  PanResponder,
  Modal,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width, height } = Dimensions.get('window');

const DigitalRulerScreen = ({ navigation }) => {
  const [measurementPoints, setMeasurementPoints] = useState([]);
  const [currentMeasurement, setCurrentMeasurement] = useState(null);
  const [unit, setUnit] = useState('cm');
  const [showUnitsModal, setShowUnitsModal] = useState(false);
  const [rulerMode, setRulerMode] = useState('measure');

  const openDrawer = () => {
    navigation.openDrawer();
  };

  // Conversion factors (approximate, device-dependent)
  const conversions = {
    cm: { factor: 37.8, symbol: 'cm', name: 'Centimeters' },
    inch: { factor: 96, symbol: 'in', name: 'Inches' },
    mm: { factor: 3.78, symbol: 'mm', name: 'Millimeters' },
    px: { factor: 1, symbol: 'px', name: 'Pixels' },
  };

  // Calculate distance between two points
  const calculateDistance = (point1, point2) => {
    const dx = point2.x - point1.x;
    const dy = point2.y - point1.y;
    const pixelDistance = Math.sqrt(dx * dx + dy * dy);
    const realDistance = pixelDistance / conversions[unit].factor;
    return realDistance.toFixed(2);
  };

  // Pan responder for measurement
  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => rulerMode === 'measure',
      onMoveShouldSetPanResponder: () => rulerMode === 'measure',
      onPanResponderGrant: (event) => {
        const { locationX, locationY } = event.nativeEvent;
        if (locationX !== undefined && locationY !== undefined) {
          setCurrentMeasurement({
            start: { x: locationX, y: locationY },
            end: { x: locationX, y: locationY },
          });
        }
      },
      onPanResponderMove: (event) => {
        const { locationX, locationY } = event.nativeEvent;
        if (locationX !== undefined && locationY !== undefined && currentMeasurement) {
          setCurrentMeasurement(prev => ({
            ...prev,
            end: { x: locationX, y: locationY },
          }));
        }
      },
      onPanResponderRelease: () => {
        if (currentMeasurement) {
          setMeasurementPoints(prev => [...prev, {
            ...currentMeasurement,
            id: Date.now(),
            distance: calculateDistance(currentMeasurement.start, currentMeasurement.end),
            unit: unit,
          }]);
          setCurrentMeasurement(null);
        }
      },
    })
  ).current;

  const clearMeasurements = () => {
    setMeasurementPoints([]);
    setCurrentMeasurement(null);
  };

  // Ruler component
  const RulerView = () => {
    if (rulerMode !== 'ruler') return null;

    const rulerLength = width - 40;
    const marks = [];
    const majorMarkInterval = conversions[unit].factor;
    const minorMarkInterval = conversions[unit].factor / 10;

    for (let i = 0; i <= rulerLength; i += minorMarkInterval) {
      const isMajor = i % majorMarkInterval === 0;
      const markHeight = isMajor ? 20 : 10;
      const markValue = (i / conversions[unit].factor).toFixed(1);

      marks.push(
        <View
          key={i}
          style={{
            position: 'absolute',
            left: i,
            top: 0,
            width: 1,
            height: markHeight,
            backgroundColor: '#333',
          }}
        />
      );

      if (isMajor && i > 0) {
        marks.push(
          <Text
            key={`label-${i}`}
            style={{
              position: 'absolute',
              left: i - 10,
              top: 25,
              fontSize: 10,
              color: '#333',
            }}
          >
            {markValue}
          </Text>
        );
      }
    }

    return (
      <View style={{
        width: rulerLength,
        height: 50,
        backgroundColor: '#f0f0f0',
        borderRadius: 5,
        position: 'relative',
        marginVertical: 20,
      }}>
        {marks}
        <Text style={{
          position: 'absolute',
          right: 5,
          top: 5,
          fontSize: 12,
          fontWeight: 'bold',
          color: '#333',
        }}>
          {conversions[unit].symbol}
        </Text>
      </View>
    );
  };

  // Protractor component
  const ProtractorView = () => {
    if (rulerMode !== 'protractor') return null;

    const radius = 100;
    const centerX = radius;
    const centerY = radius;

    return (
      <View style={{
        width: radius * 2,
        height: radius,
        position: 'relative',
        marginVertical: 20,
        alignSelf: 'center',
      }}>
        <View style={{
          width: radius * 2,
          height: radius,
          borderTopLeftRadius: radius,
          borderTopRightRadius: radius,
          borderWidth: 2,
          borderBottomWidth: 0,
          borderColor: '#333',
          backgroundColor: 'rgba(0,0,0,0.1)',
        }} />
        
        {Array.from({ length: 19 }, (_, i) => {
          const angle = (i * 10) * (Math.PI / 180);
          const markLength = i % 9 === 0 ? 15 : 10;
          const x1 = centerX + (radius - markLength) * Math.cos(angle);
          const y1 = centerY - (radius - markLength) * Math.sin(angle);
          const x2 = centerX + radius * Math.cos(angle);
          const y2 = centerY - radius * Math.sin(angle);
          
          return (
            <View
              key={i}
              style={{
                position: 'absolute',
                left: x1,
                top: y1,
                width: Math.abs(x2 - x1) || 1,
                height: Math.abs(y2 - y1) || 1,
                backgroundColor: '#333',
              }}
            />
          );
        })}
        
        <View style={{
          position: 'absolute',
          left: centerX - 2,
          top: centerY - 2,
          width: 4,
          height: 4,
          borderRadius: 2,
          backgroundColor: '#ff0000',
        }} />
        
        <Text style={{
          position: 'absolute',
          bottom: -20,
          alignSelf: 'center',
          fontSize: 12,
          fontWeight: 'bold',
          color: '#333',
        }}>
          Protractor (°)
        </Text>
      </View>
    );
  };

  // Units selection modal
  const UnitsModal = () => (
    <Modal
      visible={showUnitsModal}
      transparent={true}
      animationType="fade"
      onRequestClose={() => setShowUnitsModal(false)}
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
          }}>Select Unit</Text>
          
          {Object.entries(conversions).map(([key, value]) => (
            <TouchableOpacity
              key={key}
              style={{
                paddingVertical: 15,
                paddingHorizontal: 20,
                marginVertical: 5,
                borderRadius: 10,
                backgroundColor: unit === key ? '#007AFF' : '#f8f8f8',
              }}
              onPress={() => {
                setUnit(key);
                setShowUnitsModal(false);
              }}
            >
              <Text style={{
                fontSize: 16,
                color: unit === key ? 'white' : '#333',
                textAlign: 'center',
              }}>
                {value.name} ({value.symbol})
              </Text>
            </TouchableOpacity>
          ))}
          
          <TouchableOpacity
            style={{
              backgroundColor: '#f0f0f0',
              paddingVertical: 12,
              paddingHorizontal: 30,
              borderRadius: 8,
              alignItems: 'center',
              marginTop: 10,
            }}
            onPress={() => setShowUnitsModal(false)}
          >
            <Text style={{ color: '#333', fontSize: 16, fontWeight: '600' }}>Cancel</Text>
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
        paddingHorizontal: 20,
        paddingVertical: 15,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
      }}>
        <TouchableOpacity onPress={openDrawer} style={{ padding: 5 }}>
          <Text style={{ fontSize: 24, color: '#333' }}>☰</Text>
        </TouchableOpacity>
        <Text style={{
          fontSize: 20,
          fontWeight: 'bold',
          color: '#333',
        }}>Digital Ruler</Text>
        <View style={{ width: 32 }} />
      </View>

      {/* Mode Selection */}
      <View style={{
        backgroundColor: 'white',
        paddingHorizontal: 20,
        paddingVertical: 10,
        flexDirection: 'row',
        justifyContent: 'space-around',
        elevation: 1,
      }}>
        {[
          { key: 'measure', icon: '📏', name: 'Measure' },
          { key: 'ruler', icon: '📐', name: 'Ruler' },
          { key: 'protractor', icon: '📐', name: 'Protractor' },
        ].map((mode) => (
          <TouchableOpacity
            key={mode.key}
            style={{
              paddingVertical: 8,
              paddingHorizontal: 15,
              borderRadius: 20,
              backgroundColor: rulerMode === mode.key ? '#007AFF' : '#f0f0f0',
            }}
            onPress={() => setRulerMode(mode.key)}
          >
            <Text style={{
              fontSize: 12,
              color: rulerMode === mode.key ? 'white' : '#333',
              textAlign: 'center',
            }}>
              {mode.icon} {mode.name}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Main Content */}
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ padding: 20 }}>
        {/* Current Unit Display */}
        <View style={{
          backgroundColor: 'white',
          padding: 15,
          borderRadius: 10,
          marginBottom: 20,
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
          <Text style={{ fontSize: 16, fontWeight: '600', color: '#333' }}>
            Current Unit: {conversions[unit].name}
          </Text>
          <TouchableOpacity
            style={{
              backgroundColor: '#007AFF',
              paddingHorizontal: 15,
              paddingVertical: 8,
              borderRadius: 5,
            }}
            onPress={() => setShowUnitsModal(true)}
          >
            <Text style={{ color: 'white', fontSize: 14 }}>Change</Text>
          </TouchableOpacity>
        </View>

        {/* Ruler/Protractor Views */}
        <RulerView />
        <ProtractorView />

        {/* Measurement Area */}
        {rulerMode === 'measure' && (
          <View
            style={{
              backgroundColor: 'white',
              height: 300,
              borderRadius: 10,
              marginBottom: 20,
              position: 'relative',
              borderWidth: 2,
              borderColor: '#ddd',
              borderStyle: 'dashed',
            }}
            {...panResponder.panHandlers}
          >
            <Text style={{
              position: 'absolute',
              top: 10,
              left: 10,
              fontSize: 12,
              color: '#666',
            }}>
              Drag to measure distance
            </Text>

            {/* Current measurement line */}
            {currentMeasurement && (
              <View>
                <View
                  style={{
                    position: 'absolute',
                    left: Math.min(currentMeasurement.start.x, currentMeasurement.end.x),
                    top: Math.min(currentMeasurement.start.y, currentMeasurement.end.y),
                    width: Math.abs(currentMeasurement.end.x - currentMeasurement.start.x),
                    height: Math.abs(currentMeasurement.end.y - currentMeasurement.start.y),
                    borderWidth: 1,
                    borderColor: '#ff0000',
                    borderStyle: 'solid',
                  }}
                />
                <View
                  style={{
                    position: 'absolute',
                    left: currentMeasurement.start.x - 3,
                    top: currentMeasurement.start.y - 3,
                    width: 6,
                    height: 6,
                    borderRadius: 3,
                    backgroundColor: '#ff0000',
                  }}
                />
                <View
                  style={{
                    position: 'absolute',
                    left: currentMeasurement.end.x - 3,
                    top: currentMeasurement.end.y - 3,
                    width: 6,
                    height: 6,
                    borderRadius: 3,
                    backgroundColor: '#ff0000',
                  }}
                />
              </View>
            )}

            {/* Saved measurements */}
            {measurementPoints.map((measurement) => (
              <View key={measurement.id}>
                <View
                  style={{
                    position: 'absolute',
                    left: Math.min(measurement.start.x, measurement.end.x),
                    top: Math.min(measurement.start.y, measurement.end.y),
                    width: Math.abs(measurement.end.x - measurement.start.x),
                    height: Math.abs(measurement.end.y - measurement.start.y),
                    borderWidth: 1,
                    borderColor: '#007AFF',
                    borderStyle: 'solid',
                  }}
                />
                <View
                  style={{
                    position: 'absolute',
                    left: measurement.start.x - 3,
                    top: measurement.start.y - 3,
                    width: 6,
                    height: 6,
                    borderRadius: 3,
                    backgroundColor: '#007AFF',
                  }}
                />
                <View
                  style={{
                    position: 'absolute',
                    left: measurement.end.x - 3,
                    top: measurement.end.y - 3,
                    width: 6,
                    height: 6,
                    borderRadius: 3,
                    backgroundColor: '#007AFF',
                  }}
                />
                <Text
                  style={{
                    position: 'absolute',
                    left: (measurement.start.x + measurement.end.x) / 2 - 20,
                    top: (measurement.start.y + measurement.end.y) / 2 - 10,
                    fontSize: 12,
                    color: '#007AFF',
                    fontWeight: 'bold',
                    backgroundColor: 'white',
                    paddingHorizontal: 4,
                    borderRadius: 3,
                  }}
                >
                  {measurement.distance} {measurement.unit}
                </Text>
              </View>
            ))}
          </View>
        )}

        {/* Measurements List */}
        {measurementPoints.length > 0 && (
          <View style={{
            backgroundColor: 'white',
            borderRadius: 10,
            padding: 15,
            marginBottom: 20,
          }}>
            <Text style={{
              fontSize: 16,
              fontWeight: 'bold',
              marginBottom: 10,
              color: '#333',
            }}>
              Measurements:
            </Text>
            {measurementPoints.map((measurement, index) => (
              <Text
                key={measurement.id}
                style={{
                  fontSize: 14,
                  color: '#666',
                  marginBottom: 5,
                }}
              >
                {index + 1}. {measurement.distance} {measurement.unit}
              </Text>
            ))}
          </View>
        )}

        {/* Controls */}
        <View style={{
          flexDirection: 'row',
          justifyContent: 'space-around',
          marginBottom: 20,
        }}>
          <TouchableOpacity
            style={{
              backgroundColor: measurementPoints.length > 0 ? '#ff4444' : '#ccc',
              paddingVertical: 12,
              paddingHorizontal: 20,
              borderRadius: 8,
              flex: 1,
              marginHorizontal: 5,
            }}
            onPress={clearMeasurements}
            disabled={measurementPoints.length === 0}
          >
            <Text style={{
              color: 'white',
              textAlign: 'center',
              fontWeight: 'bold',
            }}>
              Clear All
            </Text>
          </TouchableOpacity>
        </View>

        {/* Instructions */}
        <View style={{
          backgroundColor: '#e3f2fd',
          padding: 15,
          borderRadius: 10,
          borderLeftWidth: 4,
          borderLeftColor: '#2196f3',
        }}>
          <Text style={{
            fontSize: 14,
            color: '#1565c0',
            fontWeight: 'bold',
            marginBottom: 5,
          }}>
            How to use:
          </Text>
          <Text style={{ fontSize: 12, color: '#1976d2', marginBottom: 3 }}>
            • Measure: Drag across the measurement area
          </Text>
          <Text style={{ fontSize: 12, color: '#1976d2', marginBottom: 3 }}>
            • Ruler: Use as a reference scale
          </Text>
          <Text style={{ fontSize: 12, color: '#1976d2' }}>
            • Protractor: Measure angles
          </Text>
          <Text style={{ fontSize: 12, color: '#1976d2', marginTop: 10, fontStyle: 'italic' }}>
            Camera features will be added in future updates
          </Text>
        </View>
      </ScrollView>

      {/* Units Modal */}
      <UnitsModal />
    </SafeAreaView>
  );
};

export default DigitalRulerScreen;
