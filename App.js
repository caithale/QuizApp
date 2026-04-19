import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import Question from "./components/questions/index.js";
import Summary from "./components/summary/index.js";

const Stack = createStackNavigator();

const quizData = [
  {
    prompt: "What animal is not kept as a house pet?",
    type: "multiple-choice",
    choices: ["Giraffe", "Cat", "Dog", "Rabbit"],
    correct: 0, 
  },
  {
    prompt: "How many years is in a century?",
    type: "multiple-choice",
    choices: ["10", "50", "100", "1,000"],
    correct: 2, 
  },
  {
    prompt: "Canada is south of the United States.",
    type: "true-false",
    choices: ["True", "False"],
    correct: 1,
  },
  {
    prompt: "There are only two stitches in knitting.",
    type: "true-false",
    choices: ["True", "False"],
    correct: 0, 
  },
];

const App = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Question"
        screenOptions={{
          headerShown: true, 
        }}
      >
  
        <Stack.Screen
          name="Question"
          options={{
            headerLeft: null, 
            title: "Quiz App", 
          }}
        >
          {({ navigation, route }) => {
            const currentQuestionIndex =
              route?.params?.currentQuestionIndex ?? 0;
            const userAnswers = route?.params?.userAnswers ?? [];

            return (
              <Question
                navigation={navigation}
                data={quizData}
                currentQuestionIndex={currentQuestionIndex}
                userAnswers={userAnswers}
              />
            );
          }}
        </Stack.Screen>

      
        <Stack.Screen
          name="Summary"
          options={{
            headerLeft: null, 
            title: "Summary", 
          }}
        >
          {({ route, navigation }) => {
            if (
              !route.params ||
              !route.params.data ||
              !route.params.userAnswers
            ) {
              return <Text>Error: Missing quiz data or user answers.</Text>; //check for error
            }
            return <Summary navigation={navigation} {...route.params} />;
          }}
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;