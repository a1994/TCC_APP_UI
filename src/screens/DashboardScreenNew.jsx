import React, { useState, useMemo } from 'react'
import styled from 'styled-components'
import { useNavigate } from 'react-router-dom'
import { useAppContext } from '../context/AppContext'
import { calculateScore, getScoreInterpretation } from '../data/questionsData'
import QuitPlanSection from '../components/QuitPlanSection'

const Container = styled.div`
  flex: 1;
  display: flex;
  background: #EAE7D4;
  overflow: hidden;
  min-height: 0;

  @media (max-width: 768px) {
    flex-direction: column;
    overflow-y: auto;
  }
`

const Rail = styled.div`
  width: 28px;
  background: #C8C5B0;
  border-radius: 24px;
  margin: 12px 0 12px 12px;
  flex-shrink: 0;
  position: relative;
  @media (max-width: 900px) { display: none; }
`
const RailThumb = styled.div`
  width: 28px; height: 66px;
  background: rgb(45, 55, 72); border-radius: 31px;
  position: absolute; top: 32px;
  display: flex; flex-direction: column;
  align-items: center; justify-content: center; gap: 4px;
`
const RailLine = styled.div`
  width: 14px; height: 2px;
  background: #EAE7D4; border-radius: 1px;
`

const ProfileCol = styled.div`
  width: 200px;
  flex-shrink: 0;
  padding: 36px 16px 36px 24px;
  display: flex; flex-direction: column;
  @media (max-width: 1100px) { display: none; }
`

/* Mobile-only profile bar shown at top on small screens */
const MobileProfileBar = styled.div`
  display: none;
  @media (max-width: 1100px) {
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 20px 20px 0;
    flex-shrink: 0;
  }
`
const MobileAvatar = styled.div`
  width: 48px; height: 48px; border-radius: 50%;
  background: #D5D0B8;
  display: flex; align-items: center; justify-content: center;
  font-family: 'Figtree', sans-serif;
  font-size: 20px; font-weight: 600; color: rgb(45, 55, 72);
  flex-shrink: 0;
`
const MobileUserInfo = styled.div`
  display: flex; flex-direction: column;
`
const MobileUserName = styled.div`
  font-family: 'Figtree', sans-serif;
  font-size: 16px; font-weight: 600;
  color: rgb(45, 55, 72); letter-spacing: -0.4px;
`
const MobileUserMeta = styled.div`
  font-family: 'Figtree', sans-serif;
  font-size: 13px; font-weight: 400;
  color: rgba(45,55,72,0.6);
`
const MobileReportTitle = styled.div`
  font-family: 'Figtree', sans-serif;
  font-size: 18px; font-weight: 600;
  color: rgb(45, 55, 72); letter-spacing: -0.5px;
  margin-left: auto;
`
const ReportTitle = styled.div`
  font-family: 'Figtree', sans-serif;
  font-size: 22px; font-weight: 500;
  color: rgb(45, 55, 72); letter-spacing: -0.44px;
  line-height: 1.3;
  margin-bottom: 40px;
`
const AvatarCircle = styled.div`
  width: 100px; height: 100px; border-radius: 50%;
  background: #D5D0B8;
  overflow: hidden;
  display: flex; align-items: center; justify-content: center;
  font-family: 'Figtree', sans-serif;
  font-size: 36px; font-weight: 600; color: rgb(45, 55, 72);
  margin-bottom: 16px;
  img { width: 100%; height: 100%; object-fit: cover; }
`
const UserName = styled.div`
  font-family: 'Figtree', sans-serif;
  font-size: 20px; font-weight: 500;
  color: rgb(45, 55, 72); letter-spacing: -0.6px;
  margin-bottom: 10px;
`
const UserMeta = styled.div`
  display: flex; align-items: flex-start; gap: 0;
`
const MetaBlock = styled.div`
  display: flex; flex-direction: column;
`
const MetaValue = styled.div`
  font-family: 'Figtree', sans-serif;
  font-size: 20px; font-weight: 500;
  color: rgb(45, 55, 72); letter-spacing: -0.6px;
`
const MetaLabel = styled.div`
  font-family: 'Figtree', sans-serif;
  font-size: 11px; font-weight: 500;
  color: rgba(45,55,72,0.55);
`
const MetaDivider = styled.div`
  width: 1px; height: 32px;
  background: #C8C3A8; margin: 0 12px; margin-top: 2px;
`

const Main = styled.div`
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  padding: 32px 28px 32px 24px;
  overflow-y: auto;

  @media (max-width: 768px) {
    padding: 20px 16px 32px;
    overflow-y: visible;
  }
`

const TabRow = styled.div`
  display: flex; gap: 10px; margin-bottom: 20px; flex-wrap: wrap;

  @media (max-width: 480px) {
    flex-wrap: nowrap;
    overflow-x: auto;
    padding-bottom: 4px;
    scrollbar-width: none;
    &::-webkit-scrollbar { display: none; }
  }
`
const Tab = styled.button`
  height: 40px; padding: 0 22px;
  border-radius: 70px;
  background: ${p => p.active ? '#0A4A7A' : 'transparent'};
  border: 1.5px solid ${p => p.active ? '#0A4A7A' : 'rgba(45,55,72,0.3)'};
  font-family: 'Figtree', sans-serif;
  font-size: 16px; font-weight: 500;
  color: ${p => p.active ? '#FFFEF5' : 'rgb(45, 55, 72)'};
  cursor: pointer; transition: all 0.2s; white-space: nowrap;
  &:hover { border-color: #0A4A7A; }
`

const SubTabRow = styled.div`
  display: flex; gap: 10px; margin-bottom: 20px; flex-wrap: wrap;
`

const DependencyBadge = styled.div`
  display: inline-flex; align-items: center;
  height: 30px; padding: 0 16px;
  border-radius: 20px;
  background: rgba(45,55,72,0.10);
  font-family: 'Figtree', sans-serif;
  font-size: 14px; font-weight: 500;
  color: rgb(45, 55, 72);
  margin-bottom: 20px;
  align-self: flex-start;
`

const ScoreCard = styled.div`
  background: #fff;
  border-radius: 18px;
  padding: 24px 24px 20px;
  margin-bottom: 16px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.05);
`
const ScoreLabel = styled.div`
  font-family: 'Figtree', sans-serif;
  font-size: 11px; font-weight: 500;
  color: rgba(45,55,72,0.65);
  margin-bottom: 4px;
`
const ScoreValue = styled.div`
  font-family: 'Figtree', sans-serif;
  font-size: 34px; font-weight: 500;
  color: #000; letter-spacing: -1px;
  margin-bottom: 12px;
`
const HealthBarWrap = styled.div`
  width: 100%; height: 18px;
  background: #EAE7D4; border-radius: 9px;
  overflow: hidden;
`
const HealthBarFill = styled.div`
  height: 100%; width: ${p => p.pct}%;
  background: #801F27; border-radius: 9px;
  transition: width 0.5s ease;
`

const YouAreText = styled.div`
  font-family: 'Figtree', sans-serif;
  font-size: 16px; font-weight: 400;
  color: rgba(45,55,72,0.75);
  margin-bottom: 20px;
`

const PlanRow = styled.div`
  display: flex; gap: 14px; margin-bottom: 20px; flex-wrap: wrap;
`
const PlanBtn = styled.button`
  flex: 1; min-width: 150px; height: 42px;
  border-radius: 70px;
  background: ${p => p.filled ? '#0A4A7A' : 'transparent'};
  border: 1.5px solid ${p => p.filled ? '#0A4A7A' : 'rgba(45,55,72,0.28)'};
  font-family: 'Figtree', sans-serif;
  font-size: 16px; font-weight: 500;
  color: ${p => p.filled ? '#FFFEF5' : 'rgb(45, 55, 72)'};
  cursor: pointer; transition: all 0.2s;
  &:hover { border-color: #0A4A7A; }
`

const RetakeBtn = styled.button`
  display: inline-flex; align-items: center; gap: 8px;
  background: none; border: none; cursor: pointer;
  font-family: 'Figtree', sans-serif;
  font-size: 14px; font-weight: 500;
  color: rgb(45, 55, 72); margin-bottom: 20px;
  align-self: flex-start;
`

const DescText = styled.p`
  font-family: 'Figtree', sans-serif;
  font-size: 16px; font-weight: 400;
  color: rgba(45,55,72,0.8);
  line-height: 1.6;
  margin-bottom: 24px;
  max-width: 720px;
  strong { font-weight: 600; color: rgb(45, 55, 72); }
`

const AnalyticsCard = styled.div`
  background: #3A4456;
  border-radius: 18px;
  padding: 24px;
  margin-bottom: 20px;
  display: flex; gap: 14px; flex-wrap: wrap;
`
const MetricChip = styled.div`
  background: rgba(255,255,255,0.09);
  border-radius: 12px;
  padding: 14px 18px;
  min-width: 110px;
`
const ChipLabel = styled.div`
  font-family: 'Figtree', sans-serif;
  font-size: 11px; color: rgba(255,254,245,0.55);
  margin-bottom: 4px;
`
const ChipValue = styled.div`
  font-family: 'Figtree', sans-serif;
  font-size: 20px; font-weight: 500;
  color: #FFFEF5; letter-spacing: -0.4px;
`

const FAQBtn = styled.button`
  height: 44px; padding: 0 32px;
  border-radius: 70px; border: none;
  background: #0A4A7A; color: #FFFEF5;
  font-family: 'Figtree', sans-serif;
  font-size: 16px; font-weight: 500;
  cursor: pointer; align-self: stretch;
  margin-top: 4px;
  &:hover { background: #083d66; }
`

/* ── RIGHT PRODUCT PANEL ──────────────────────────────────────────────── */
const ProductPanel = styled.div`
  width: 270px;
  flex-shrink: 0;
  background: rgb(45, 55, 72);
  display: flex; flex-direction: column;
  padding: 28px 20px 28px;
  overflow-y: auto;
  @media (max-width: 1000px) { display: none; }
`
const PanelTitle = styled.div`
  font-family: 'Figtree', sans-serif;
  font-size: 20px; font-weight: 500;
  color: #FFFEF5; letter-spacing: -0.4px;
  margin-bottom: 20px;
`
const ProductList = styled.div`
  display: flex; flex-direction: column;
  flex: 1;
`
const ProductRow = styled.div`
  display: flex; align-items: center; gap: 12px;
  padding: 14px 0;
  border-bottom: 1px solid rgba(255,254,245,0.08);
  cursor: pointer;
  &:last-child { border-bottom: none; }
`
const ProductImg = styled.div`
  width: 60px; height: 60px; border-radius: 10px;
  background: #3E4F66; flex-shrink: 0;
  overflow: hidden;
  display: flex; align-items: center; justify-content: center;
  img {
    width: 100%; height: 100%;
    object-fit: cover;
  }
`
const ProductInfo = styled.div`
  flex: 1; min-width: 0;
`
const ProductName = styled.div`
  font-family: 'Figtree', sans-serif;
  font-size: 15px; font-weight: 400;
  color: #FFFEF5; letter-spacing: -0.3px;
  margin-bottom: 4px;
`
const ProductPriceRow = styled.div`
  display: flex; align-items: center; gap: 8px;
`
const ProductPrice = styled.div`
  font-family: 'Figtree', sans-serif;
  font-size: 14px; font-weight: 500;
  color: rgba(255,254,245,0.65);
  text-decoration: ${p => p.strike ? 'line-through' : 'none'};
  text-decoration-color: #B05050;
`
const FreeBadge = styled.div`
  background: #98C4DE; color: #0A4A7A;
  font-family: 'Figtree', sans-serif;
  font-size: 11px; font-weight: 600;
  padding: 2px 9px; border-radius: 20px;
`
const ChevronRight = styled.div`
  color: rgba(255,254,245,0.4); font-size: 16px; flex-shrink: 0;
`

const SubtotalBox = styled.div`
  border-top: 1px solid rgba(255,254,245,0.12);
  padding-top: 20px; margin-top: 8px;
`
const SubtotalLabel = styled.div`
  font-family: 'Figtree', sans-serif;
  font-size: 18px; font-weight: 500;
  color: #FFFEF5; margin-bottom: 12px;
`
const SubtotalRow = styled.div`
  display: flex; align-items: center; gap: 10px; flex-wrap: wrap;
`
const SubtotalPrice = styled.div`
  font-family: 'Figtree', sans-serif;
  font-size: 24px; font-weight: 700;
  color: #98C4DE; letter-spacing: -0.6px;
`
const OldPrice = styled.div`
  font-family: 'Figtree', sans-serif;
  font-size: 15px; font-weight: 500;
  color: rgba(255,254,245,0.4);
  text-decoration: line-through;
  text-decoration-color: #B05050;
`
const BuyNowBtn = styled.button`
  margin-left: auto;
  height: 38px; padding: 0 20px;
  border-radius: 20px; border: none;
  background: #EAE7D4; color: rgb(45, 55, 72);
  font-family: 'Figtree', sans-serif;
  font-size: 14px; font-weight: 600;
  cursor: pointer; white-space: nowrap;
  &:hover { background: #fff; }
`

/* Mobile-only product section shown below main content */
const MobileProductPanel = styled.div`
  display: none;
  @media (max-width: 1000px) {
    display: flex;
    flex-direction: column;
    background: rgb(45, 55, 72);
    margin: 16px 16px 24px;
    border-radius: 20px;
    padding: 24px 20px;
  }
`

/* ─────────────────────────────────────────────────────────────────────── */

const DashboardScreenNew = () => {
  const navigate = useNavigate()
  const { userData, updateProgress, quizAnswers, resetQuiz } = useAppContext()
  const [activeTab, setActiveTab] = useState('score')
  const [activeSubTab, setActiveSubTab] = useState('tobacco')
  const [showQuitPlan, setShowQuitPlan] = useState(false)

  // Calculate score from quiz answers
  const score = useMemo(() => calculateScore(quizAnswers), [quizAnswers])
  const scoreInfo = useMemo(() => getScoreInterpretation(score), [score])
  const maxScore = 36
  const scorePercent = (score / maxScore) * 100

  const name = userData.name || 'User'
  const age = userData.age || '—'
  const gender = userData.gender || '—'
  const initials = name.charAt(0).toUpperCase()

  const handleRetakeTest = () => {
    resetQuiz()
    navigate('/quiz')
  }

  const products = [
    {
      img: '/product-images/qpuff-bottle.png',
      type: 'img',
      name: 'Q-Puff Mouthwash',
      price: '₹355',
      free: true,
    },
    {
      type: 'svg',
      icon: (
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="6" y="4" width="20" height="24" rx="4" fill="#98C4DE" opacity="0.3"/>
          <rect x="12" y="1" width="8" height="5" rx="2" fill="#98C4DE" opacity="0.5"/>
          <circle cx="16" cy="17" r="5" fill="#98C4DE" opacity="0.7"/>
          <rect x="14" y="15" width="4" height="4" rx="1" fill="#FFFEF5"/>
        </svg>
      ),
      name: 'Pre-Cancer Tablets',
      price: '₹499',
      free: true,
    },
    {
      type: 'svg',
      icon: (
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="4" y="6" width="24" height="22" rx="4" fill="#98C4DE" opacity="0.3"/>
          <rect x="4" y="6" width="24" height="7" rx="4" fill="#98C4DE" opacity="0.5"/>
          <rect x="10" y="1" width="4" height="7" rx="2" fill="#98C4DE" opacity="0.6"/>
          <rect x="18" y="1" width="4" height="7" rx="2" fill="#98C4DE" opacity="0.6"/>
          <rect x="9" y="18" width="5" height="2" rx="1" fill="#FFFEF5"/>
          <rect x="9" y="22" width="8" height="2" rx="1" fill="#FFFEF5"/>
        </svg>
      ),
      name: '3 Months Plan',
      price: '₹499 × 3',
      free: false,
    },
  ]

  return (
    <Container>
      <Rail>
        <RailThumb>
          <RailLine /><RailLine /><RailLine />
        </RailThumb>
      </Rail>

      {/* Mobile profile bar — only visible below 1100px */}
      <MobileProfileBar>
        <MobileAvatar>{initials}</MobileAvatar>
        <MobileUserInfo>
          <MobileUserName>{name}</MobileUserName>
          <MobileUserMeta>{age} · {gender}</MobileUserMeta>
        </MobileUserInfo>
        <MobileReportTitle>Revoral Quit Report</MobileReportTitle>
      </MobileProfileBar>

      <ProfileCol>
        <ReportTitle>Revoral Quit{"\n"}Report</ReportTitle>
        <AvatarCircle>
          <img
            src="https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/3bddaff3-1de9-442c-8b22-6a1e2477e18e"
            alt={name}
            onError={e => { e.target.style.display='none' }}
          />
          {initials}
        </AvatarCircle>
        <UserName>{name}</UserName>
        <UserMeta>
          <MetaBlock>
            <MetaValue>{age}</MetaValue>
            <MetaLabel>Age</MetaLabel>
          </MetaBlock>
          <MetaDivider />
          <MetaBlock>
            <MetaValue>{gender}</MetaValue>
            <MetaLabel>Gender</MetaLabel>
          </MetaBlock>
        </UserMeta>
      </ProfileCol>

      <Main>
        <TabRow>
          <Tab active={activeTab === 'score'}     onClick={() => setActiveTab('score')}>Your Score</Tab>
          <Tab active={activeTab === 'analytics'} onClick={() => setActiveTab('analytics')}>Your Analytics</Tab>
        </TabRow>

        {activeTab === 'score' && (
          <>
            <SubTabRow>
              <Tab active={activeSubTab === 'tobacco'} onClick={() => setActiveSubTab('tobacco')}>Tobacco Usage</Tab>
              <Tab active={activeSubTab === 'habits'}  onClick={() => setActiveSubTab('habits')}>Habits &amp; Attempts</Tab>
            </SubTabRow>

            <DependencyBadge style={{ background: `${scoreInfo.color}15`, color: scoreInfo.color }}>
              {scoreInfo.level}
            </DependencyBadge>

            <ScoreCard>
              <ScoreLabel>Your Quit Test Score</ScoreLabel>
              <ScoreValue>{score}/{maxScore}</ScoreValue>
              <HealthBarWrap>
                <HealthBarFill pct={scorePercent} style={{ background: scoreInfo.color }} />
              </HealthBarWrap>
            </ScoreCard>

            <YouAreText style={{ fontSize: '18px', fontWeight: 500, color: 'rgb(45, 55, 72)', marginBottom: '12px' }}>
              Recommended: {scoreInfo.recommendation}
            </YouAreText>

            <PlanRow>
              <PlanBtn filled onClick={() => setShowQuitPlan(!showQuitPlan)}>Your Quit Plan</PlanBtn>
              <PlanBtn onClick={() => {}}>Progress Roadmap</PlanBtn>
            </PlanRow>

            <RetakeBtn onClick={handleRetakeTest}>
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                <path d="M4 11a7 7 0 1 0 1.5-4.3" stroke="#801F27" strokeWidth="1.5" strokeLinecap="round"/>
                <polyline points="1,5 4.5,7 6,3" stroke="#801F27" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
              </svg>
              Retake Test
            </RetakeBtn>

            <DescText>
              {scoreInfo.details}
            </DescText>

            <QuitPlanSection expanded={showQuitPlan} onToggle={() => setShowQuitPlan(!showQuitPlan)} quizAnswers={quizAnswers} />
          </>
        )}

        {activeTab === 'analytics' && (
          <>
            <SubTabRow>
              <Tab active={activeSubTab === 'tobacco'} onClick={() => setActiveSubTab('tobacco')}>Tobacco Usage</Tab>
              <Tab active={activeSubTab === 'habits'}  onClick={() => setActiveSubTab('habits')}>Habits &amp; Attempts</Tab>
            </SubTabRow>

            <AnalyticsCard>
              <MetricChip><ChipLabel>Duration</ChipLabel><ChipValue>5 yrs</ChipValue></MetricChip>
              <MetricChip><ChipLabel>Frequency</ChipLabel><ChipValue>6–7/day</ChipValue></MetricChip>
              <MetricChip><ChipLabel>First Use</ChipLabel><ChipValue>30 min</ChipValue></MetricChip>
              <MetricChip><ChipLabel>Quit Attempts</ChipLabel><ChipValue>1+</ChipValue></MetricChip>
            </AnalyticsCard>

            <PlanRow>
              <PlanBtn filled>Your Quit Plan</PlanBtn>
              <PlanBtn>Progress Roadmap</PlanBtn>
            </PlanRow>
          </>
        )}

        <FAQBtn onClick={() => { updateProgress(7); navigate('/faq') }}>
          View FAQs
        </FAQBtn>
      </Main>

      {/* Right product panel (desktop) */}
      <ProductPanel>
        <PanelTitle>What You'll Get?:</PanelTitle>
        <ProductList>
          {products.map((p, i) => (
            <ProductRow key={i}>
              <ProductImg>
                {p.type === 'img'
                  ? <img src={p.img} alt={p.name} onError={e => { e.target.style.display='none' }} />
                  : p.icon
                }
              </ProductImg>
              <ProductInfo>
                <ProductName>{p.name}</ProductName>
                <ProductPriceRow>
                  <ProductPrice strike={p.free}>{p.price}</ProductPrice>
                  {p.free && <FreeBadge>Free</FreeBadge>}
                </ProductPriceRow>
              </ProductInfo>
              <ChevronRight>›</ChevronRight>
            </ProductRow>
          ))}
        </ProductList>
        <SubtotalBox>
          <SubtotalLabel>Subtotal:</SubtotalLabel>
          <SubtotalRow>
            <SubtotalPrice>₹3599</SubtotalPrice>
            <OldPrice>₹5999</OldPrice>
            <BuyNowBtn>Buy Now</BuyNowBtn>
          </SubtotalRow>
        </SubtotalBox>
      </ProductPanel>

      {/* Mobile product panel (below content on small screens) */}
      <MobileProductPanel>
        <PanelTitle>What You'll Get?:</PanelTitle>
        <ProductList>
          {products.map((p, i) => (
            <ProductRow key={i}>
              <ProductImg>
                {p.type === 'img'
                  ? <img src={p.img} alt={p.name} onError={e => { e.target.style.display='none' }} />
                  : p.icon
                }
              </ProductImg>
              <ProductInfo>
                <ProductName>{p.name}</ProductName>
                <ProductPriceRow>
                  <ProductPrice strike={p.free}>{p.price}</ProductPrice>
                  {p.free && <FreeBadge>Free</FreeBadge>}
                </ProductPriceRow>
              </ProductInfo>
              <ChevronRight>›</ChevronRight>
            </ProductRow>
          ))}
        </ProductList>
        <SubtotalBox>
          <SubtotalLabel>Subtotal:</SubtotalLabel>
          <SubtotalRow>
            <SubtotalPrice>₹3599</SubtotalPrice>
            <OldPrice>₹5999</OldPrice>
            <BuyNowBtn>Buy Now</BuyNowBtn>
          </SubtotalRow>
        </SubtotalBox>
      </MobileProductPanel>
    </Container>
  )
}

export default DashboardScreenNew
