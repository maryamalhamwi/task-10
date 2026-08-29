import styled from "styled-components";

export const ButtonStyles = styled.div`
  display: inline-block;

  button {
    background-color: var(--main-color);
    color: var(--soft-color);
    border: 1px solid var(--main-color);
    border-radius: var(--radius);
    padding: 0.5rem 2rem;
    font-size: 1.2rem;
    margin-inline-end: 1rem;
    display: inline-flex;
    align-items: center;
    gap: 0.35rem;
    cursor: pointer;
  }
`;
