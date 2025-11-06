import { useRouter } from 'expo-router';
import { useRef, useState } from 'react';
import {
  Dimensions,
  FlatList,
  Image,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { data } from '../data';

const { width } = Dimensions.get('window');

const OnboardingScreen = () => {
  const router = useRouter();
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = useRef(null);

  const handleScroll = (event) => {
    const scrollPosition = event.nativeEvent.contentOffset.x;
    const index = Math.round(scrollPosition / width);
    setCurrentIndex(index);
  };

  const handleNext = () => {
    if (currentIndex < data.length - 1) {
      flatListRef.current?.scrollToIndex({
        index: currentIndex + 1,
        animated: true,
      });
    } else {
      router.replace('/login');
    }
  };

  const renderItem = ({ item }) => (
    <View style={{ width }} className="h-full bg-black">
      <Image
        className="w-full h-[500px] mb-6"
        source={item.image}
        resizeMode="cover"
        borderBottomLeftRadius={40}
        borderBottomRightRadius={40}
      />
      <View className="flex gap-4 px-6">
        <Text className="text-white text-4xl tracking-tight text-center font-bold leading-tight">
          {item.title}
        </Text>
        <Text className="text-base text-center text-gray-300 mt-2 leading-relaxed px-4">
          {item.desc}
        </Text>
      </View>
    </View>
  );

  return (
    <View className="w-full h-full bg-black">
      <StatusBar hidden />

      <FlatList
        ref={flatListRef}
        data={data}
        renderItem={renderItem}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        keyExtractor={(item) => item.id.toString()}
      />

      <View className="absolute bottom-0 left-0 right-0 px-6 pb-16">
        {/* Pagination Dots */}
        <View className="flex flex-row justify-center items-center gap-2 mb-8">
          {data.map((_, index) => (
            <View
              key={index}
              className={`h-2 rounded-full transition-all ${
                index === currentIndex ? 'w-8 bg-blue-600' : 'w-2 bg-gray-400'
              }`}
            />
          ))}
        </View>

        {/* Button */}
        <TouchableOpacity
          className="w-full p-4 bg-blue-600 rounded-full"
          onPress={handleNext}
        >
          <Text className="text-white text-center font-semibold text-base">
            {currentIndex === data.length - 1 ? 'Get Started' : 'Next'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default OnboardingScreen;
