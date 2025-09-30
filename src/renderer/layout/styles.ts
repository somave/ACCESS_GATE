import styled from "styled-components";

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  width: 100vw;
  height: 100vh;
`;

export const Header = styled.header`
  -webkit-app-region: drag;
  display: flex;
  height: 35px;
  width: 100%;
  user-select: none;
  justify-content: flex-end;
  background-color: rgba(26, 26, 26, 1);
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.2);

  * {
    -webkit-app-region: no-drag;
  }
`;

export const ButtonContainer = styled.div`
  display: flex;
  height: 35px;
  justify-content: center;
  align-items: center;
`;



export const Button = styled.button`
  width: 35px;
  height: 35px;
  border: none;
  color: white;
  font-size: 16px;
  cursor: pointer;
  background-color: transparent;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 10px;

  // Hover effects
  &:hover {
    background-color: rgba(255, 255, 255, 0.1);
  }

  // consegue identificar o botão de fechar
  &:nth-child(3):hover {
    background-color: #e811239c;
  }

  .minimize-icon-wrapper {
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;

    > .minimize-icon {
      height: 1px;
      background-color: white;
      width: 80%;
    }
  }
  .maximize-icon-wrapper {
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;

    > .maximize-icon {
      width: 70%;
      height: 70%;
      border: 1px solid white;
      border-radius: 2px;
    }
  }
  .close-icon-wrapper {
    width: 0%;
    height: 100%;
    display: flex;
    /* justify-content: center;
    align-items: center; */
    position: relative;
    top: 0px;
    left: 0px;
    

    > .close-icon, .close-icon-2 {
      position: absolute;
      width: 1px;
      height: 90%;
      background-color: white;
      top: 0;
      left: 50%;
      transform-origin: center;
      z-index: 1;
      pointer-events: none;
    }
    > .close-icon {
      transform: rotate(45deg);
    }
    > .close-icon-2 {
      transform: rotate(-45deg);
    }
  }
`;

export const Content = styled.main`
  flex: 1;
  background-color: #1d1d1dff;
  /* background-color: #f5f5f5; */
`;
