import { Text, View } from 'react-native';

const Button = ({ color, children, margin }) => {
  return (
    <View className={`text`}>
      <Text>{children}</Text>
    </View>
  );
};

export default Button;
