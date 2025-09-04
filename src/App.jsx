import React from "react";
import QuickChoice from "./components/Quickchoice";
import QuickChoiceLayout from "./components/QuickChoiceLayout";

export default function App() {
  return (
    <QuickChoiceLayout>
      <QuickChoice />
    </QuickChoiceLayout>
  );
}
