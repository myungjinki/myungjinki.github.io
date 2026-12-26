import { styled } from "styled-components";

const Notice = styled.footer`
  width: 100%;
  padding: 16px;
  font-size: 13px;
  line-height: 1.6;
  color: var(--pico-muted-color, #6b7280);
  box-sizing: border-box;
  overflow-wrap: anywhere;

  details {
    max-width: 640px;
    margin: 0 auto;
    padding: 0;
    border: 0;
  }

  summary {
    margin: 0;
    padding: 4px 0;
    font-size: 13px;
    font-weight: normal;
    cursor: pointer;
    color: inherit;
  }

  p {
    margin: 8px 0 0;
    font-size: 13px;
    color: inherit;
  }
`;

const AnalyticsNotice = () => {
  return (
    <Notice>
      <details>
        <summary>방문 수를 세는 방법</summary>
        <p>
          이 사이트는 몇 번 열렸는지 세려고 미국 회사 Cloudflare의 Web
          Analytics를 씁니다. 화면을 열고 떠날 때 화면의 주소와 들어온 곳, 연
          시각과 열리는 데 걸린 시간, 브라우저와 운영체제의 종류와 버전, 화면에서
          누른 요소의 이름이 Cloudflare로 갑니다. 연결할 때 IP 주소도 전해지지만,
          Cloudflare는 저장하지 않는다고 밝히고 있습니다. 처리하는 곳은 한국이
          아닐 수 있습니다.
        </p>
        <p>
          쿠키는 쓰지 않습니다. 나라와 기기 종류 같은 통계는 Cloudflare에 남고,
          운영자는 지난 6개월을 볼 수 있습니다. 운영자가 따로 남기는 것은 날짜와
          화면마다 열린 횟수뿐입니다.
        </p>
        <p>
          원하지 않으면 광고 차단 프로그램으로 cloudflareinsights.com을 막아
          주세요. 막아도 화면은 그대로 보입니다.
        </p>
      </details>
    </Notice>
  );
};

export default AnalyticsNotice;
