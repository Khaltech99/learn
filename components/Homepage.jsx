import React from 'react';
import { View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LottieView from 'lottie-react-native';

const Homepage = () => {
  return (
    <View className="bg-[#F1D3D3] h-full w-full p-6">
      <SafeAreaView>
        <Text className="text-4xl font-bold tracking-wide">Hire experts</Text>
        <Text className="text-4xl font-bold tracking-wide">For your next</Text>
        <Text className="text-4xl font-bold tracking-wide">Project</Text>
        <LottieView
          style={{ width: '100%', height: 400 }}
          source={require('../assets/Competences.json')}
          autoPlay
          loop
        />
        <Text className="text-xl font-bold tracking-wide">
          Dicover talented proffexxionals
        </Text>
        <Text className="text-xl font-bold tracking-wide">
          ready to join your team and help
        </Text>
        <Text className="text-xl font-bold tracking-wide">
          deliver outstanding results
        </Text>
        <FlatList />
      </SafeAreaView>
    </View>
  );
};

export default Homepage;
