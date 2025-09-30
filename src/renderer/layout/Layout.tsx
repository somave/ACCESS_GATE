import React from "react";
import { Outlet } from "react-router-dom";
import {
  ButtonContainer,
  Container,
  Content,
  Header,
  Button,
} from "./styles";

const Layout: React.FC = () => {
  return (
    <Container>
      <Header>
        <ButtonContainer>
          <Button onClick={() => window.electronAPI.minimize()}>
            <div className="minimize-icon-wrapper">
              <div className="minimize-icon"/>
            </div>
          </Button>
          <Button onClick={() => window.electronAPI.maximize()}>
            <div className="maximize-icon-wrapper">
              <div className="maximize-icon"/>
            </div>
          </Button>
          <Button onClick={() => window.electronAPI.close()}>
            <div className="close-icon-wrapper">
              <div className="close-icon"/>
              <div className="close-icon-2"/>
            </div>
          </Button>
        </ButtonContainer>
      </Header>
      <Content>
        <Outlet />
      </Content>
    </Container>
  );
};

export default Layout;
