import { styled } from "styled-components";
import AnalyticsNotice from "./components/AnalyticsNotice";
import Router from "./Router";

const Layout = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
`;

const Content = styled.div`
  flex: 1;
`;

function App() {
  return (
    <Layout>
      <Content>
        <Router />
      </Content>
      <AnalyticsNotice />
    </Layout>
  );
}

export default App;
