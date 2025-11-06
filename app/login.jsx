import { Ionicons } from '@expo/vector-icons';
import {
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const Login = () => {
  return (
    <>
      <StatusBar backgroundColor="#fff" barStyle="dark-content" />
      <SafeAreaView className="flex-1 bg-white">
        <View className="flex-1 px-6 mt-10">
          {/* Header */}
          <View className="mb-8">
            <Text className="text-3xl font-bold text-center capitalize mb-2">
              Welcome Back
            </Text>
          </View>

          {/* Form */}
          <View className="gap-6">
            {/* Email/Phone Input */}
            <View>
              <Text className="text-sm font-medium text-gray-700 mb-2">
                Phone or Email Address
              </Text>
              <View className="flex-row items-center border-2 border-gray-300 rounded-full px-4 py-3">
                <Ionicons name="person-outline" size={20} color="#6B7280" />
                <TextInput
                  placeholder="Enter your phone or email"
                  className="flex-1 ml-3 text-base"
                  placeholderTextColor="#9CA3AF"
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              </View>
            </View>

            {/* Password Input */}
            <View>
              <Text className="text-sm font-medium text-gray-700 mb-2">
                Password
              </Text>
              <View className="flex-row items-center border-2 border-gray-300 rounded-full px-4 py-3">
                <Ionicons
                  name="lock-closed-outline"
                  size={20}
                  color="#6B7280"
                />
                <TextInput
                  placeholder="Enter your password"
                  className="flex-1 ml-3 text-base"
                  placeholderTextColor="#9CA3AF"
                  secureTextEntry
                />
                <TouchableOpacity>
                  <Ionicons name="eye-off-outline" size={20} color="#6B7280" />
                </TouchableOpacity>
              </View>
            </View>

            {/* Forgot Password */}
            <TouchableOpacity className="self-end">
              <Text className="text-blue-600 font-medium">
                Forgot Password?
              </Text>
            </TouchableOpacity>

            {/* Login Button */}
            <TouchableOpacity className="bg-blue-600 rounded-full py-4 mt-4">
              <Text className="text-white text-center font-semibold text-base">
                Sign In
              </Text>
            </TouchableOpacity>

            {/* Sign Up Link */}
            <View className="flex-row justify-center items-center mt-6">
              <Text className="text-gray-600">New User? </Text>
              <TouchableOpacity>
                <Text className="text-blue-600 font-semibold">
                  Create Account
                </Text>
              </TouchableOpacity>
            </View>

            {/* Divider */}
            <View className="flex-row justify-center items-center gap-3 my-4">
              <View className="flex-1 h-[1px] bg-gray-300" />
              <Text className="text-gray-400 text-sm">or sign in with</Text>
              <View className="flex-1 h-[1px] bg-gray-300" />
            </View>

            {/* Social Sign In Buttons */}
            <View className="gap-3">
              {/* Google Button */}
              <TouchableOpacity className="flex-row items-center justify-center border-2 border-gray-300 rounded-full py-3 gap-3">
                <Ionicons name="logo-google" size={20} color="#DB4437" />
                <Text className="text-gray-700 text-center font-semibold text-base">
                  Continue with Google
                </Text>
              </TouchableOpacity>

              {/* Apple Button */}
              <TouchableOpacity className="flex-row items-center justify-center rounded-full py-3 gap-3 border-2 border-gray-300">
                <Ionicons name="logo-apple" size={20} color="#000" />
                <Text className="text-black text-center font-semibold text-base">
                  Continue with Apple
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </SafeAreaView>
    </>
  );
};

export default Login;
