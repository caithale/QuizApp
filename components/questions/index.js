import React, { useState, useEffect } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { ButtonGroup } from "@rneui/base";

const Question = ({ navigation, data, currentQuestionIndex, userAnswers }) => {
    const currentQuestion = data[currentQuestionIndex];
    const [selectedIndexes, setSelectedIndexes] = useState([]);

    useEffect(() => {
        setSelectedIndexes([]);
    }, [currentQuestionIndex]);

    const handleAnswer = (index) => {
        if (
            currentQuestion.type === "multiple-answer" ||
            currentQuestionIndex === 0
        ) {
            let updatedIndexes = selectedIndexes.includes(index)
            ? selectedIndexes.filter((i) => i !== index)
            : [...selectedIndexes, index];

            setSelectedIndexes(updatedIndexes);
            const updatedAnswers = [...userAnswers];
            updatedAnswers[currentQuestionIndex] = updatedIndexes;
            navigation.setParams({ userAnswers: updatedAnswers });
        } else {
            setSelectedIndexes([index]);
            const updatedAnswers = [...userAnswers];
            updatedAnswers[currentQuestionIndex] = index;
            navigation.setParams({ userAnswers: updatedAnswers });
        }
    };

    const handleNextQuestion = () => {
        if (currentQuestionIndex === data.length - 1) {
            navigation.navigate("Summary", { data, userAnswers });
        } else {
            navigation.navigate("Question", {
                currentQuestionIndex: currentQuestionIndex + 1,
                userAnswers,
            });
        }
    };

    const renderTouchableOpacityChoices = () => {
        return currentQuestion.choices.map((choice, index) => (
        <TouchableOpacity
            key={index}
            onPress={() => handleAnswer(index)}
            style={[
                StyleSheet.choiceButton,
                selectedIndexes.includes(index) && StyleSheet.selectedChoiceButton,
            ]}
        >
            <Text
            style={[
                StyleSheet.choiceButton,
                selectedIndexes.includes(index) && styles.selectedChoiceText
            ]}
            >
                {choice}
            </Text>
        </TouchableOpacity> 
        ));
    };

    const renderButtonGroup = () => {
        return (
            <View style={styles.buttonGroupContainer}>
                {currentQuestion.choices.map((choice, index) => (
                    <TouchableOpacity
                    key={index}
                    onPress={() => handleAnswer(index)}
                    style={[
                        styles.buttonGroupButton,
                        selectedIndexes.includes(index) &&
                        styles.selectedButtonGroupButton,
                    ]}
                >
                    <Text 
                    style={[
                        styles.buttonGroupText,
                        selectedIndexes.includes(index) &&
                        styles.selectButtonGroupText,
                    ]}
                    >
                        {choice}
                    </Text>
                </TouchableOpacity>
                ))}
            </View>
        );
    };

    if (!currentQuestion || !currentQuestion.choices) {
        return <Text>Question not found</Text>;
    }

    return (
        <View styles={styles.container}>
            <Text style={styles.prompt}>{currentQuestion.prompt}</Text>
            {currentQuestionIndex === 0
                ? renderTouchableOpacityChoices()
                : renderButtonGroup()}
            <TouchableOpacity onPress={handleNextQuestion} style={styles.nextButton}>
                <Text style={styles.nextButtonText}>
                    {currentQuestionIndex === data.length - 1 ? "Finish Quiz" : "Next"}
                </Text>
            </TouchableOpacity>
        </View>
    );   
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff",
  },
  prompt: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#181818",
    marginBottom: 20,
    textAlign: "center",
  },
  choicesContainer: {
    marginBottom: 20,
  },
  choiceButton: {
    padding: 15,
    marginVertical: 8,
    borderWidth: 1,
    borderColor: "#6151b3",
    borderRadius: 10,
    backgroundColor: "#ffffff",
    alignItems: "center",
  },
  selectedChoiceButton: {
    backgroundColor: "#6151b3",
  },
  choiceText: {
    fontSize: 16,
    color: "#6151b3",
  },
  selectedChoiceText: {
    color: "#fff",
  },
  nextButton: {
    marginTop: 20,
    backgroundColor: "#6151b3",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },
  nextButtonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  buttonGroupContainer: {
    flexDirection: "column", 
    marginVertical: 10,
  },

  buttonGroupButton: {
    borderWidth: 1,
    borderColor: "#6151b3",
    borderRadius: 5,
    marginBottom: 10, 
    backgroundColor: "#fff",
    paddingVertical: 15,
  },

  selectedButtonGroupButton: {
    backgroundColor: "#6151b3", 
  },

  buttonGroupText: {
    fontSize: 16,
    color: "#6151b3",
    textAlign: "center",
  },

  selectedButtonGroupText: {
    color: "#fff",
  },
});

export default Question;