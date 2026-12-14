import React, { useState } from "react";
import styled, { css } from "styled-components";

const Row = styled.div`
  display: flex;
  gap: 10px;
  width: 100%;
`;

const Input = styled.input`
  flex: 1;
  padding: 12px;
  border: 1px solid
    ${(props) => (props.hasvalue === "true" ? "#6366f1" : "#ddd")};
  border-radius: 8px;
  font-size: 14px;
  outline: none;

  &:focus {
    border-color: #6366f1;
    box-shadow: 0 0 0 2px rgba(99, 102, 241, 0.15);
  }
`;

const AddButton = styled.button`
  padding: 12px 22px;
  border: none;
  border-radius: 8px;
  background-color: #6366f1;
  color: white;
  font-weight: 600;
  cursor: pointer;

  &:hover:not(:disabled) {
    background-color: #4f46e5;
  }

  ${(props) =>
    props.disabled &&
    css`
      opacity: 0.5;
      cursor: not-allowed;
    `}
`;

export default function AddTodo({ onAdd }) {
  const [text, setText] = useState("");

  function handleSubmit() {
    const trimmedText = text.trim();

    if (!trimmedText) return;

    onAdd(trimmedText);
    setText("");
  }

  function handleKeyDown(e) {
    if (e.key === "Enter") {
      handleSubmit();
    }
  }

  return (
    <Row>
      <Input
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="New todo..."
        hasvalue={text.length > 0 ? "true" : "false"}
      />

      <AddButton onClick={handleSubmit} disabled={!text.trim()}>
        Add
      </AddButton>
    </Row>
  );
}
