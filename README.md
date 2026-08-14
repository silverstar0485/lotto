# 🎰 스마트 로또 6/45 (통계 기반 가중치 추출기)

> 동행복권 최근 당첨 번호 통계 분석 기반 **가중치 랜덤 추첨(Weighted Random Sampling)** 알고리즘이 적용된 스마트 로또 6/45 번호 생성기 웹 애플리케이션입니다.

![Tech Stack](https://img.shields.io/badge/React-19-blue?logo=react)
![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-v4-38bdf8?logo=tailwindcss)
![Express](https://img.shields.io/badge/Node.js-Express-green?logo=nodedotjs)
![License](https://img.shields.io/badge/License-MIT-amber)

---

## ✨ 핵심 기능 (Key Features)

1. **📊 통계 기반 5게임 가중치 자동 추출**
   - 동행복권 최근 회차(20회, 30회, 50회) 당첨 번호 출현 빈도를 분석합니다.
   - $Weight(n) = \text{Count}(n) + \text{Base Weight}$ 공식에 따른 **가중치 확률 추첨 알고리즘**을 적용합니다.
   - 한 번의 클릭으로 6개 중복 없는 로또 번호 5세트(A, B, C, D, E)를 **오름차순 정렬**하여 생성합니다.

2. **🚫/📌 제외 번호 및 고정 번호 튜닝 UI**
   - **제외 번호 (Exclusion)**: 최대 10개까지 지정 가능 (추첨 리스트에서 100% 제거).
   - **고정 번호 (Inclusion)**: 최대 5개까지 지정 가능 (모든 게임에 필수 pre-fill 후 나머지 자리만 가중치 추첨).
   - 1~45 인터랙티브 그리드 및 탭 전환 모드 제공.

3. **🔥/❄️ 최근 당첨 통계 & 히트맵 시각화**
   - 최신 당첨 회차, 당첨 번호 및 보너스 번호, 1등 당첨금 정보 표출.
   - **Hot Numbers** (최다 출현 TOP 5) & **Cold Numbers** (최저 출현 TOP 5) 통계 제공.
   - 1~45 번호별 출현 빈도 히트맵 및 막대 시각화.

4. **🎨 공식 로또 공 색상 3D 디자인 & 복사 기능**
   - **1~10**: 노란색 (`#FBC400`)
   - **11~20**: 파란색 (`#69C8F2`)
   - **21~30**: 빨간색 (`#FF7272`)
   - **31~40**: 회색 (`#AAAAAA`)
   - **41~45**: 초록색 (`#B0D840`)
   - 전체 5게임 한 번에 클립보드 복사 및 개별 게임 복사 기능.

---

## 🛠️ 기술 스택 (Tech Stack)

- **Frontend**: React 19, Tailwind CSS v4, Lucide React (Icons), Vite
- **Backend**: Node.js Express (CORS 프록시 & 통계 데이터 집계 엔진)

---

## 🚀 빠른 시작 (Quick Start)

### 1. 레포지토리 클론 및 패키지 설치

```bash
git clone https://github.com/{username}/{repository-name}.git
cd lotto-generator
npm install
```

### 2. 개발 서버 실행 (Frontend + Backend)

```bash
npm run dev
```
브라우저에서 `http://localhost:5173` 접속.

### 3. 프로덕션 빌드 & 서버 실행

```bash
npm run build
npm run server
```
브라우저에서 `http://localhost:3001` 접속.

---

## 📄 라이선스 (License)

MIT License
