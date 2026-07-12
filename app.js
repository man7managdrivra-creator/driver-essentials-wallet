'use strict';

const STORAGE_KEY = 'driver-essentials-wallet-v1';

const defaultState = {
  mode: 'driver',
  screen: {
    driver: 'home',
    admin: 'dashboard',
    partner: 'scan',
  },
  driver: {
    id: 'DRV-1027',
    name: 'Bikram Thapa',
    phone: '984XXXXXXX',
    vehicleType: 'moto',
    driverType: 'Fleet Moto',
    rating: 4.9,
    rewardBalance: 425,
    topupBalance: 1000,
    lockedBonus: 250,
    ridesToday: 18,
    ridesMonth: 624,
    fareToday: 1860,
    fareMonth: 65000,
    completionPoints: 624,
  },
  settings: {
    coinPerRupee: 10,
    rewardExpiryDays: 120,
    minRedeem: 50,
    maxRewardRedeemDay: 500,
    maxTopupRedeemDay: 5000,
    fleetDailyTarget: 1500,
    feeRates: {
      moto: 3,
      taxi: 3,
      courier: 2.6,
      delivery: 2.5,
      fleet: 3,
    },
    rewardShares: {
      moto: 18,
      taxi: 20,
      courier: 12,
      delivery: 12,
      fleet: 15,
    },
  },
  partners: [
    {
      id: 'P-001',
      name: 'Valley Fuel Center',
      category: 'Fuel',
      area: 'Koteshwor',
      contact: '01-XXXXXXX',
      discount: 2,
      status: 'Active',
      icon: '⛽',
      x: 62,
      y: 42,
      limit: 1000,
    },
    {
      id: 'P-002',
      name: 'Dai Grocery Mart',
      category: 'Groceries',
      area: 'Baneshwor',
      contact: '980XXXXXXX',
      discount: 5,
      status: 'Active',
      icon: '🛒',
      x: 48,
      y: 55,
      limit: 2500,
    },
    {
      id: 'P-003',
      name: 'Driver Meal House',
      category: 'Food',
      area: 'Gwarko',
      contact: '984XXXXXXX',
      discount: 8,
      status: 'Active',
      icon: '🍛',
      x: 32,
      y: 68,
      limit: 600,
    },
    {
      id: 'P-004',
      name: 'Quick Wash Garage',
      category: 'Wash',
      area: 'Maharajgunj',
      contact: '981XXXXXXX',
      discount: 10,
      status: 'Paused',
      icon: '🧼',
      x: 38,
      y: 32,
      limit: 800,
    },
  ],
  offers: [
    {
      id: 'O-001',
      title: '650 Moto Rides Monthly Grocery Support',
      type: 'Milestone',
      driverType: 'Moto/Fleet',
      reward: 500,
      requirement: 'Complete 650 moto rides this month',
      status: 'Active',
    },
    {
      id: 'O-002',
      title: 'Taxi Gold Fuel Boost',
      type: 'Milestone',
      driverType: 'Taxi',
      reward: 1000,
      requirement: 'Complete 450 taxi rides this month',
      status: 'Active',
    },
    {
      id: 'O-003',
      title: 'No Cancellation Week',
      type: 'Performance',
      driverType: 'All',
      reward: 150,
      requirement: 'Zero cancelled rides for 7 days',
      status: 'Active',
    },
  ],
  rewards: [
    {
      id: 'R-001',
      title: 'Fuel Wallet Use',
      category: 'Fuel',
      amount: 200,
      description: 'Use wallet balance for fuel at active fuel partners.',
      icon: '⛽',
      partnerRequired: true,
    },
    {
      id: 'R-002',
      title: 'Grocery Essentials',
      category: 'Groceries',
      amount: 500,
      description: 'Use for rice, oil, food items, or household essentials.',
      icon: '🛒',
      partnerRequired: true,
    },
    {
      id: 'R-003',
      title: 'Mobile Recharge',
      category: 'Recharge',
      amount: 100,
      description: 'Office processed recharge from wallet balance.',
      icon: '📱',
      partnerRequired: false,
    },
    {
      id: 'R-004',
      title: 'Service Fee Discount',
      category: 'Office',
      amount: 300,
      description: 'Reduce partner-office service fee from reward balance.',
      icon: '🏢',
      partnerRequired: false,
    },
    {
      id: 'R-005',
      title: 'LPG / Rice Support',
      category: 'Groceries',
      amount: 1000,
      description: 'Monthly milestone support for bigger essentials.',
      icon: '🍚',
      partnerRequired: true,
    },
  ],
  transactions: [
    {
      id: 'T-1001',
      type: 'reward',
      title: 'Ride reward added',
      subtitle: 'Moto ride · fare Rs. 100 · reward share 15%',
      amount: 0.45,
      createdAt: Date.now() - 1000 * 60 * 34,
    },
    {
      id: 'T-1002',
      type: 'topup',
      title: 'Company top-up added',
      subtitle: 'eSewa reference ESW-1288 verified by admin',
      amount: 1000,
      createdAt: Date.now() - 1000 * 60 * 60 * 5,
    },
    {
      id: 'T-1003',
      type: 'redeem',
      title: 'Fuel redemption confirmed',
      subtitle: 'Valley Fuel Center · used reward first',
      amount: -200,
      createdAt: Date.now() - 1000 * 60 * 60 * 28,
    },
    {
      id: 'T-1004',
      type: 'bonus',
      title: 'Weekly no-cancellation bonus',
      subtitle: 'Performance reward added to reward balance',
      amount: 150,
      createdAt: Date.now() - 1000 * 60 * 60 * 52,
    },
  ],
  pendingRedemptions: [],
  settlements: [
    {
      id: 'S-001',
      partnerId: 'P-001',
      partnerName: 'Valley Fuel Center',
      amount: 200,
      status: 'Pending',
      createdAt: Date.now() - 1000 * 60 * 60 * 28,
    },
  ],
};

let state = loadState();
let categoryFilter = 'All';
let partnerFilter = 'All';

const app = document.getElementById('app');
const bottomNav = document.getElementById('bottomNav');
const viewTitle = document.getElementById('viewTitle');
const toast = document.getElementById('toast');
const modalBackdrop = document.getElementById('modalBackdrop');
const modalContent = document.getElementById('modalContent');
const modalClose = document.getElementById('modalClose');

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return structuredClone(defaultState);
    return mergeDeep(structuredClone(defaultState), JSON.parse(saved));
  } catch (error) {
    console.warn('Failed to load state:', error);
    return structuredClone(defaultState);
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  updateDesktopPanel();
}

function mergeDeep(target, source) {
  Object.keys(source || {}).forEach((key) => {
    if (
      source[key] &&
      typeof source[key] === 'object' &&
      !Array.isArray(source[key]) &&
      target[key] &&
      typeof target[key] === 'object' &&
      !Array.isArray(target[key])
    ) {
      mergeDeep(target[key], source[key]);
    } else {
      target[key] = source[key];
    }
  });
  return target;
}

function money(value) {
  const number = Number(value) || 0;
  return `Rs. ${number.toLocaleString('en-NP', {
    minimumFractionDigits: number % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  })}`;
}

function coinsFromRupees(value) {
  return Math.round((Number(value) || 0) * state.settings.coinPerRupee);
}

function totalBalance() {
  return Math.max(0, state.driver.rewardBalance + state.driver.topupBalance);
}

function activeScreen() {
  return state.screen[state.mode];
}

function setMode(mode) {
  state.mode = mode;
  document.querySelectorAll('.mode-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.mode === mode);
  });
  render();
  saveState();
}

function setScreen(screen) {
  state.screen[state.mode] = screen;
  render();
  saveState();
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove('show'), 2600);
}

function openModal(html) {
  modalContent.innerHTML = html;
  modalBackdrop.classList.add('show');
  modalBackdrop.setAttribute('aria-hidden', 'false');
}

function closeModal() {
  modalBackdrop.classList.remove('show');
  modalBackdrop.setAttribute('aria-hidden', 'true');
  modalContent.innerHTML = '';
}

function updateTime() {
  const time = new Date().toLocaleTimeString('en-NP', {
    hour: '2-digit',
    minute: '2-digit',
  });
  document.getElementById('currentTime').textContent = time;
}

function updateDesktopPanel() {
  const activePartners = state.partners.filter((p) => p.status === 'Active').length;
  const settlementDue = state.settlements
    .filter((s) => s.status === 'Pending')
    .reduce((sum, item) => sum + Number(item.amount || 0), 0);
  const driverType = state.driver.vehicleType === 'taxi' ? 'taxi' : state.driver.vehicleType === 'fleet' ? 'fleet' : 'moto';

  document.getElementById('desktopTotalBalance').textContent = money(totalBalance());
  document.getElementById('desktopRewardShare').textContent = `${state.settings.rewardShares[driverType] || 0}%`;
  document.getElementById('desktopPartners').textContent = activePartners;
  document.getElementById('desktopSettlement').textContent = money(settlementDue);
}

function render() {
  const screen = activeScreen();
  const config = getNavConfig(state.mode);
  const current = config.find((item) => item.id === screen) || config[0];
  viewTitle.textContent = current.title;

  bottomNav.style.gridTemplateColumns = `repeat(${config.length}, 1fr)`;
  bottomNav.innerHTML = config
    .map(
      (item) => `
        <button class="nav-btn ${item.id === screen ? 'active' : ''}" data-screen="${item.id}" type="button">
          <span>${item.icon}</span>${item.label}
        </button>
      `,
    )
    .join('');

  app.innerHTML = getScreenHtml(state.mode, screen);
  attachScreenEvents();
  updateDesktopPanel();
}

function getNavConfig(mode) {
  if (mode === 'admin') {
    return [
      { id: 'dashboard', label: 'Dash', icon: '▣', title: 'Admin Dashboard' },
      { id: 'settings', label: 'Rules', icon: '⚙', title: 'Fee & Reward Rules' },
      { id: 'topup', label: 'Top-up', icon: '＋', title: 'Top-up & Adjust' },
      { id: 'partners', label: 'Partners', icon: '⌖', title: 'Partner Control' },
      { id: 'reports', label: 'Reports', icon: '⇩', title: 'Reports' },
    ];
  }

  if (mode === 'partner') {
    return [
      { id: 'scan', label: 'Scan', icon: '▦', title: 'Partner Scan' },
      { id: 'today', label: 'Today', icon: '◷', title: 'Today’s Redemptions' },
      { id: 'settle', label: 'Settle', icon: '₨', title: 'Settlement' },
    ];
  }

  return [
    { id: 'home', label: 'Home', icon: '⌂', title: 'Essentials Wallet' },
    { id: 'rides', label: 'Rides', icon: '✦', title: 'Ride Rewards' },
    { id: 'redeem', label: 'Redeem', icon: '◉', title: 'Redeem' },
    { id: 'partners', label: 'Map', icon: '⌖', title: 'Nearby Partners' },
    { id: 'profile', label: 'Profile', icon: '♡', title: 'Driver Profile' },
  ];
}

function getScreenHtml(mode, screen) {
  if (mode === 'admin') {
    return {
      dashboard: renderAdminDashboard,
      settings: renderAdminSettings,
      topup: renderAdminTopup,
      partners: renderAdminPartners,
      reports: renderAdminReports,
    }[screen]();
  }

  if (mode === 'partner') {
    return {
      scan: renderPartnerScan,
      today: renderPartnerToday,
      settle: renderPartnerSettlement,
    }[screen]();
  }

  return {
    home: renderDriverHome,
    rides: renderDriverRides,
    redeem: renderDriverRedeem,
    partners: renderDriverPartners,
    profile: renderDriverProfile,
  }[screen]();
}

function renderWalletCard() {
  return `
    <section class="wallet-card">
      <div class="row-between">
        <div>
          <p class="eyebrow" style="color: rgba(255,255,255,.75)">Available wallet</p>
          <h3>Driver Essentials</h3>
        </div>
        <span class="badge black">${getLevel().name}</span>
      </div>
      <div class="balance-line">
        <div>
          <strong>${money(totalBalance()).replace('Rs. ', '₨ ')}</strong>
          <small>${coinsFromRupees(totalBalance()).toLocaleString('en-NP')} coins value</small>
        </div>
      </div>
      <div class="wallet-split">
        <div class="wallet-pill">
          <span>Reward Balance</span>
          <strong>${money(state.driver.rewardBalance)}</strong>
        </div>
        <div class="wallet-pill">
          <span>Top-up Balance</span>
          <strong>${money(state.driver.topupBalance)}</strong>
        </div>
      </div>
    </section>
  `;
}

function getLevel() {
  const points = state.driver.completionPoints;
  if (points >= 6000) return { name: 'Diamond Driver', next: 'Max', min: 6000, max: 6000 };
  if (points >= 3000) return { name: 'Gold Driver', next: 'Diamond', min: 3000, max: 6000 };
  if (points >= 1000) return { name: 'Silver Driver', next: 'Gold', min: 1000, max: 3000 };
  return { name: 'Bronze Driver', next: 'Silver', min: 0, max: 1000 };
}

function renderDriverHome() {
  const level = getLevel();
  const levelProgress = level.max === level.min ? 100 : ((state.driver.completionPoints - level.min) / (level.max - level.min)) * 100;
  const monthlyTarget = 650;
  const targetProgress = Math.min(100, (state.driver.ridesMonth / monthlyTarget) * 100);
  const remaining = Math.max(0, monthlyTarget - state.driver.ridesMonth);

  return `
    ${renderWalletCard()}
    <section class="card">
      <div class="card-head">
        <div>
          <p class="eyebrow">Good morning, Dai 👋</p>
          <h3>Drive safe in the Valley</h3>
        </div>
        <span class="badge green">${state.driver.rating} ★</span>
      </div>
      <div class="metric-grid">
        <div class="metric-tile">
          <span>Rides today</span>
          <strong>${state.driver.ridesToday}</strong>
          <small class="muted">Fleet target based</small>
        </div>
        <div class="metric-tile">
          <span>Today fare</span>
          <strong>${money(state.driver.fareToday).replace('Rs. ', '')}</strong>
          <small class="muted">Avg moto fare Rs. 100</small>
        </div>
      </div>
      <div class="btn-row">
        <button class="primary" data-action="completeRide">Complete Ride</button>
        <button class="ghost" data-goto="redeem">Redeem</button>
      </div>
    </section>

    <section class="card">
      <div class="row-between">
        <div>
          <p class="eyebrow">Monthly essentials</p>
          <h3>${remaining === 0 ? 'Grocery support unlocked' : `${remaining} rides left`}</h3>
        </div>
        <span class="badge">${state.driver.ridesMonth}/${monthlyTarget}</span>
      </div>
      <div class="progress-wrap">
        <div class="progress-meta"><span>Grocery support target</span><span>${Math.round(targetProgress)}%</span></div>
        <div class="progress-bar"><span style="width:${targetProgress}%"></span></div>
      </div>
      <p class="small muted">Complete ${monthlyTarget} moto rides to unlock ${money(500)} essentials support.</p>
    </section>

    <section class="card">
      <div class="row-between">
        <div>
          <p class="eyebrow">Driver level</p>
          <h3>${level.name}</h3>
        </div>
        <span class="badge orange">Next: ${level.next}</span>
      </div>
      <div class="progress-wrap">
        <div class="progress-meta"><span>${state.driver.completionPoints} points</span><span>${Math.round(levelProgress)}%</span></div>
        <div class="progress-bar"><span style="width:${levelProgress}%"></span></div>
      </div>
    </section>

    <section class="card">
      <div class="card-head">
        <h3>Recent activity</h3>
        <button class="ghost" data-goto="redeem" type="button">View</button>
      </div>
      ${renderTransactions(4)}
    </section>
  `;
}

function renderDriverRides() {
  const projection = projectMonthlyEarning();
  return `
    <section class="card">
      <p class="eyebrow">Ride earning simulator</p>
      <h3>Reward comes from partner fee share</h3>
      <p class="small muted">Change vehicle type and fare to see how much goes to reward balance and how much stays as partner income.</p>
      <form class="form-grid" id="rideForm">
        <div class="two-col">
          <div class="form-row">
            <label for="rideVehicle">Ride type</label>
            <select id="rideVehicle" name="vehicleType">
              ${option('fleet', 'Fleet Moto', state.driver.vehicleType)}
              ${option('moto', 'Moto Aggregate', state.driver.vehicleType)}
              ${option('taxi', 'Taxi / Comfort', state.driver.vehicleType)}
              ${option('courier', 'Courier / Cargo', state.driver.vehicleType)}
              ${option('delivery', 'Delivery', state.driver.vehicleType)}
            </select>
          </div>
          <div class="form-row">
            <label for="rideFare">Fare amount</label>
            <input id="rideFare" name="fare" type="number" min="20" step="5" value="${state.driver.vehicleType === 'taxi' ? 400 : 100}" />
          </div>
        </div>
        <button class="primary wide" type="submit">Complete Demo Ride</button>
      </form>
    </section>

    <section class="card">
      <div class="card-head"><h3>Monthly projection</h3><span class="badge green">Safe model</span></div>
      <div class="metric-grid">
        <div class="metric-tile">
          <span>Moto reward value</span>
          <strong>${money(projection.moto.rewardLow)}–${money(projection.moto.rewardHigh).replace('Rs. ', '')}</strong>
          <small class="muted">25–27 rides/day</small>
        </div>
        <div class="metric-tile">
          <span>Taxi reward value</span>
          <strong>${money(projection.taxi.rewardLow)}–${money(projection.taxi.rewardHigh).replace('Rs. ', '')}</strong>
          <small class="muted">15–20 rides/day</small>
        </div>
      </div>
      <p class="notice">Use normal rewards as monthly essentials discount. Use top-up balance for bigger items like rice or LPG.</p>
    </section>

    <section class="card">
      <h3>How current ride reward works</h3>
      <div class="table-like">
        ${renderRuleRow('Partner fee', `${state.settings.feeRates[state.driver.vehicleType] || 3}% of fare`)}
        ${renderRuleRow('Reward share', `${state.settings.rewardShares[state.driver.vehicleType] || 15}% of partner fee`)}
        ${renderRuleRow('Coin value', `${state.settings.coinPerRupee} coins = Rs. 1`)}
        ${renderRuleRow('Fleet rule', `Rewards after daily target of ${money(state.settings.fleetDailyTarget)}`)}
      </div>
    </section>
  `;
}

function renderDriverRedeem() {
  const categories = ['All', ...new Set(state.rewards.map((item) => item.category))];
  const rewards = categoryFilter === 'All' ? state.rewards : state.rewards.filter((item) => item.category === categoryFilter);
  const pending = state.pendingRedemptions.filter((item) => item.status === 'Pending');

  return `
    ${renderWalletCard()}
    <section class="card">
      <div class="card-head">
        <div>
          <p class="eyebrow">Redeem wallet</p>
          <h3>Fuel, grocery, food, recharge</h3>
        </div>
        <span class="badge">Min ${money(state.settings.minRedeem)}</span>
      </div>
      <div class="chip-row">
        ${categories.map((cat) => `<button class="chip ${cat === categoryFilter ? 'active' : ''}" data-filter-category="${cat}" type="button">${cat}</button>`).join('')}
      </div>
      ${rewards.map(renderRewardCard).join('')}
    </section>

    <section class="card">
      <div class="card-head"><h3>Pending redeem codes</h3><span class="badge black">${pending.length}</span></div>
      ${pending.length ? pending.map(renderPendingRedeem).join('') : '<div class="empty-state"><strong>No pending code</strong>Create a QR/code at a partner reward.</div>'}
    </section>

    <section class="card">
      <h3>History</h3>
      ${renderTransactions(8)}
    </section>
  `;
}

function renderRewardCard(reward) {
  const canAfford = totalBalance() >= reward.amount;
  const partnerText = reward.partnerRequired ? 'Partner QR required' : 'Office processed';
  return `
    <article class="reward-card">
      <div class="reward-icon">${reward.icon}</div>
      <div>
        <div class="row-between">
          <h4>${reward.title}</h4>
          <span class="badge ${canAfford ? 'green' : ''}">${money(reward.amount)}</span>
        </div>
        <p>${reward.description}</p>
        <p class="small muted" style="margin-top:6px">${partnerText}</p>
      </div>
      <div class="reward-actions">
        <button class="${canAfford ? 'primary' : 'ghost'}" data-action="redeemReward" data-reward-id="${reward.id}" type="button">
          ${reward.partnerRequired ? 'Create Code' : 'Redeem'}
        </button>
        <button class="ghost" data-action="showRewardInfo" data-reward-id="${reward.id}" type="button">Details</button>
      </div>
    </article>
  `;
}

function renderPendingRedeem(item) {
  return `
    <div class="list-card">
      <div class="row-between">
        <div>
          <h4>${item.title}</h4>
          <p>${item.partnerName} · ${money(item.amount)}</p>
        </div>
        <span class="badge black kbd-code">${item.code}</span>
      </div>
      <p class="small muted">Give this code to the partner portal. Demo QR expires manually when confirmed/cancelled.</p>
    </div>
  `;
}

function renderDriverPartners() {
  const categories = ['All', ...new Set(state.partners.map((p) => p.category))];
  const partners = state.partners.filter((p) => partnerFilter === 'All' || p.category === partnerFilter);
  return `
    <section class="card">
      <div class="card-head">
        <div>
          <p class="eyebrow">Valid partners</p>
          <h3>Redeem around the Valley</h3>
        </div>
        <span class="badge">Demo map</span>
      </div>
      <div class="partner-map">
        <div class="valley-line"></div>
        ${partners
          .map((p) => `<button class="map-pin" style="left:${p.x}%;top:${p.y}%" title="${p.name}" data-partner-id="${p.id}" type="button"><span>${p.icon}</span></button>`)
          .join('')}
      </div>
      <div class="chip-row">
        ${categories.map((cat) => `<button class="chip ${cat === partnerFilter ? 'active' : ''}" data-filter-partner="${cat}" type="button">${cat}</button>`).join('')}
      </div>
    </section>
    <section class="card">
      <h3>Partner list</h3>
      ${partners.map(renderPartnerCard).join('')}
    </section>
  `;
}

function renderPartnerCard(partner) {
  return `
    <article class="list-card">
      <div class="row-between">
        <div>
          <h4>${partner.icon} ${partner.name}</h4>
          <p>${partner.category} · ${partner.area} · ${partner.discount}% partner discount</p>
        </div>
        <span class="badge ${partner.status === 'Active' ? 'green' : 'orange'}">${partner.status}</span>
      </div>
      <div class="btn-row">
        <button class="ghost" data-action="partnerInfo" data-partner-id="${partner.id}" type="button">View</button>
        <button class="primary" data-goto="redeem" type="button">Redeem</button>
      </div>
    </article>
  `;
}

function renderDriverProfile() {
  const level = getLevel();
  return `
    <section class="card">
      <div class="row-between">
        <div>
          <p class="eyebrow">Driver profile</p>
          <h3>${state.driver.name}</h3>
          <p class="small muted">${state.driver.id} · ${state.driver.phone}</p>
        </div>
        <span class="badge green">${state.driver.rating} ★</span>
      </div>
      <div class="metric-grid">
        <div class="metric-tile"><span>Driver type</span><strong>${state.driver.driverType}</strong><small class="muted">Editable in future backend</small></div>
        <div class="metric-tile"><span>Level</span><strong>${level.name.split(' ')[0]}</strong><small class="muted">${state.driver.completionPoints} points</small></div>
      </div>
    </section>

    <section class="card">
      <h3>Wallet accounting</h3>
      <div class="table-like">
        ${renderRuleRow('Reward balance', money(state.driver.rewardBalance))}
        ${renderRuleRow('Top-up balance', money(state.driver.topupBalance))}
        ${renderRuleRow('Locked bonus', money(state.driver.lockedBonus))}
        ${renderRuleRow('Total available', money(totalBalance()))}
      </div>
    </section>

    <section class="card">
      <h3>Top-up request idea</h3>
      <p class="small muted">In the real app, driver uploads eSewa/Khalti/bank reference. Admin verifies and adds top-up.</p>
      <button class="primary wide" data-action="openTopupRequest" type="button">Request Top-up Demo</button>
    </section>

    <section class="card">
      <h3>Demo controls</h3>
      <div class="btn-row">
        <button class="ghost" data-action="exportData" type="button">Export JSON</button>
        <button class="danger" data-action="resetDemo" type="button">Reset</button>
      </div>
    </section>
  `;
}

function renderAdminDashboard() {
  const pendingSettlement = state.settlements.filter((item) => item.status === 'Pending').reduce((sum, item) => sum + item.amount, 0);
  const rewardLiability = state.driver.rewardBalance + state.driver.lockedBonus;
  const topupLiability = state.driver.topupBalance;
  const pendingCodes = state.pendingRedemptions.filter((item) => item.status === 'Pending').length;
  return `
    <section class="card">
      <p class="eyebrow">Partner office control</p>
      <h3>Overview</h3>
      <div class="metric-grid">
        <div class="metric-tile"><span>Reward liability</span><strong>${money(rewardLiability)}</strong><small class="muted">Company expense</small></div>
        <div class="metric-tile"><span>Top-up liability</span><strong>${money(topupLiability)}</strong><small class="muted">Driver deposited</small></div>
        <div class="metric-tile"><span>Pending settlement</span><strong>${money(pendingSettlement)}</strong><small class="muted">Pay partners</small></div>
        <div class="metric-tile"><span>Open codes</span><strong>${pendingCodes}</strong><small class="muted">QR/code pending</small></div>
      </div>
    </section>

    <section class="card">
      <div class="card-head"><h3>Reward pool simulator</h3><span class="badge">Current rules</span></div>
      <div class="table-like">
        ${renderRuleRow('Moto partner fee', `${state.settings.feeRates.moto}%`)}
        ${renderRuleRow('Moto reward share', `${state.settings.rewardShares.moto}% of partner fee`)}
        ${renderRuleRow('Taxi partner fee', `${state.settings.feeRates.taxi}%`)}
        ${renderRuleRow('Taxi reward share', `${state.settings.rewardShares.taxi}% of partner fee`)}
      </div>
      <button class="primary wide" style="margin-top:12px" data-goto="settings" type="button">Edit Rules</button>
    </section>

    <section class="card">
      <div class="card-head"><h3>Active offers</h3><button class="ghost" data-action="addOfferModal" type="button">Add</button></div>
      ${state.offers.map(renderOfferCard).join('')}
    </section>
  `;
}

function renderOfferCard(offer) {
  return `
    <article class="list-card">
      <div class="row-between">
        <div>
          <h4>${offer.title}</h4>
          <p>${offer.requirement} · ${money(offer.reward)}</p>
        </div>
        <span class="badge ${offer.status === 'Active' ? 'green' : 'orange'}">${offer.status}</span>
      </div>
    </article>
  `;
}

function renderAdminSettings() {
  const s = state.settings;
  return `
    <form class="form-grid" id="settingsForm">
      <section class="setting-card">
        <p class="eyebrow">Partner fee %</p>
        <h3>Collected from completed fare</h3>
        <div class="two-col" style="margin-top:12px">
          ${inputField('Moto', 'fee_moto', s.feeRates.moto)}
          ${inputField('Taxi', 'fee_taxi', s.feeRates.taxi)}
          ${inputField('Courier', 'fee_courier', s.feeRates.courier)}
          ${inputField('Delivery', 'fee_delivery', s.feeRates.delivery)}
          ${inputField('Fleet', 'fee_fleet', s.feeRates.fleet)}
          ${inputField('Coin/Rs.', 'coinPerRupee', s.coinPerRupee)}
        </div>
      </section>

      <section class="setting-card">
        <p class="eyebrow">Reward share %</p>
        <h3>Part of partner fee sent to reward wallet</h3>
        <div class="two-col" style="margin-top:12px">
          ${inputField('Moto', 'share_moto', s.rewardShares.moto)}
          ${inputField('Taxi', 'share_taxi', s.rewardShares.taxi)}
          ${inputField('Courier', 'share_courier', s.rewardShares.courier)}
          ${inputField('Delivery', 'share_delivery', s.rewardShares.delivery)}
          ${inputField('Fleet', 'share_fleet', s.rewardShares.fleet)}
          ${inputField('Fleet target', 'fleetDailyTarget', s.fleetDailyTarget)}
        </div>
      </section>

      <section class="setting-card">
        <p class="eyebrow">Redemption limits</p>
        <h3>Control risk and liability</h3>
        <div class="two-col" style="margin-top:12px">
          ${inputField('Minimum redeem', 'minRedeem', s.minRedeem)}
          ${inputField('Reward/day cap', 'maxRewardRedeemDay', s.maxRewardRedeemDay)}
          ${inputField('Top-up/day cap', 'maxTopupRedeemDay', s.maxTopupRedeemDay)}
          ${inputField('Reward expiry days', 'rewardExpiryDays', s.rewardExpiryDays)}
        </div>
      </section>
      <button class="primary wide" type="submit">Save Settings</button>
    </form>
  `;
}

function inputField(label, name, value) {
  return `
    <div class="form-row">
      <label for="${name}">${label}</label>
      <input id="${name}" name="${name}" type="number" step="0.1" value="${value}" />
    </div>
  `;
}

function renderAdminTopup() {
  return `
    <section class="card">
      <p class="eyebrow">Manual top-up</p>
      <h3>Add balance after payment verification</h3>
      <form class="form-grid" id="topupForm">
        <div class="form-row">
          <label>Driver</label>
          <input name="driver" value="${state.driver.id} · ${state.driver.name}" readonly />
        </div>
        <div class="two-col">
          <div class="form-row">
            <label>Amount</label>
            <input name="amount" type="number" min="1" value="500" />
          </div>
          <div class="form-row">
            <label>Wallet type</label>
            <select name="walletType">
              <option value="topup">Top-up Balance</option>
              <option value="reward">Reward Balance</option>
              <option value="locked">Locked Bonus</option>
            </select>
          </div>
        </div>
        <div class="two-col">
          <div class="form-row">
            <label>Payment method</label>
            <select name="method">
              <option>eSewa</option>
              <option>Khalti</option>
              <option>Bank Transfer</option>
              <option>Cash at Office</option>
              <option>Offer Bonus</option>
            </select>
          </div>
          <div class="form-row">
            <label>Reference</label>
            <input name="reference" placeholder="TXN-12345" />
          </div>
        </div>
        <button class="primary wide" type="submit">Add Balance</button>
      </form>
    </section>

    <section class="card">
      <h3>Current driver balance</h3>
      <div class="table-like">
        ${renderRuleRow('Reward balance', money(state.driver.rewardBalance))}
        ${renderRuleRow('Top-up balance', money(state.driver.topupBalance))}
        ${renderRuleRow('Locked bonus', money(state.driver.lockedBonus))}
      </div>
    </section>
  `;
}

function renderAdminPartners() {
  return `
    <section class="card">
      <div class="card-head"><h3>Add valid partner</h3><span class="badge">Fuel/Grocery/Food</span></div>
      <form class="form-grid" id="partnerForm">
        <div class="form-row"><label>Partner name</label><input name="name" placeholder="Example Grocery Mart" required /></div>
        <div class="two-col">
          <div class="form-row"><label>Category</label><select name="category"><option>Fuel</option><option>Groceries</option><option>Food</option><option>Wash</option><option>Garage</option></select></div>
          <div class="form-row"><label>Area</label><input name="area" placeholder="Koteshwor" required /></div>
        </div>
        <div class="two-col">
          <div class="form-row"><label>Discount %</label><input name="discount" type="number" value="5" min="0" /></div>
          <div class="form-row"><label>Daily limit</label><input name="limit" type="number" value="1000" min="0" /></div>
        </div>
        <button class="primary wide" type="submit">Add Partner</button>
      </form>
    </section>
    <section class="card">
      <h3>Partner list</h3>
      ${state.partners.map((partner) => `
        <article class="list-card">
          <div class="row-between">
            <div><h4>${partner.icon} ${partner.name}</h4><p>${partner.category} · ${partner.area} · Limit ${money(partner.limit)}</p></div>
            <span class="badge ${partner.status === 'Active' ? 'green' : 'orange'}">${partner.status}</span>
          </div>
          <div class="btn-row">
            <button class="ghost" data-action="togglePartner" data-partner-id="${partner.id}" type="button">${partner.status === 'Active' ? 'Pause' : 'Activate'}</button>
            <button class="danger" data-action="deletePartner" data-partner-id="${partner.id}" type="button">Delete</button>
          </div>
        </article>
      `).join('')}
    </section>
  `;
}

function renderAdminReports() {
  const partnerTotals = state.settlements.reduce((acc, item) => {
    if (!acc[item.partnerName]) acc[item.partnerName] = 0;
    if (item.status === 'Pending') acc[item.partnerName] += Number(item.amount || 0);
    return acc;
  }, {});

  return `
    <section class="card">
      <p class="eyebrow">Reports</p>
      <h3>Liability & settlement</h3>
      <div class="table-like">
        ${renderRuleRow('Reward liability', money(state.driver.rewardBalance + state.driver.lockedBonus))}
        ${renderRuleRow('Top-up liability', money(state.driver.topupBalance))}
        ${renderRuleRow('Total wallet balance', money(totalBalance()))}
        ${renderRuleRow('Pending QR/codes', state.pendingRedemptions.filter((i) => i.status === 'Pending').length)}
      </div>
      <div class="btn-row">
        <button class="ghost" data-action="exportData" type="button">Export JSON</button>
        <button class="primary" data-action="exportCsv" type="button">Export CSV</button>
      </div>
    </section>

    <section class="card">
      <h3>Partner settlement due</h3>
      ${Object.keys(partnerTotals).length ? Object.entries(partnerTotals).map(([name, amount]) => renderRuleRow(name, money(amount))).join('') : '<div class="empty-state"><strong>No pending settlement</strong>Confirmed redemptions will appear here.</div>'}
    </section>

    <section class="card">
      <h3>All transactions</h3>
      ${renderTransactions(20)}
    </section>
  `;
}

function renderPartnerScan() {
  const pending = state.pendingRedemptions.filter((item) => item.status === 'Pending');
  return `
    <section class="card">
      <p class="eyebrow">Merchant portal</p>
      <h3>Enter driver redeem code</h3>
      <form class="form-grid" id="scanForm">
        <div class="form-row">
          <label>Redeem code</label>
          <input name="code" class="kbd-code" placeholder="RC-1234" value="${pending[0]?.code || ''}" />
        </div>
        <button class="primary wide" type="submit">Check Code</button>
      </form>
      <p class="small muted">For real launch, this becomes QR camera scan + secure backend validation.</p>
    </section>

    <section class="card">
      <h3>Pending demo codes</h3>
      ${pending.length ? pending.map(renderPendingRedeem).join('') : '<div class="empty-state"><strong>No active code</strong>Create one from Driver → Redeem.</div>'}
    </section>
  `;
}

function renderPartnerToday() {
  const today = state.transactions.filter((tx) => tx.type === 'redeem').slice(0, 10);
  return `
    <section class="card">
      <p class="eyebrow">Today</p>
      <h3>Partner accepted redemptions</h3>
      ${today.length ? renderTransactions(10, today) : '<div class="empty-state"><strong>No accepted redemption</strong>Confirmed codes will appear here.</div>'}
    </section>
  `;
}

function renderPartnerSettlement() {
  const pending = state.settlements.filter((item) => item.status === 'Pending');
  const total = pending.reduce((sum, item) => sum + item.amount, 0);
  return `
    <section class="card">
      <p class="eyebrow">Settlement</p>
      <h3>${money(total)} pending</h3>
      <p class="small muted">Company pays merchant weekly/monthly after confirming all redemptions.</p>
      <button class="primary wide" data-action="markSettled" type="button">Mark All Settled Demo</button>
    </section>
    <section class="card">
      <h3>Pending settlement lines</h3>
      ${pending.length ? pending.map((item) => `
        <article class="list-card"><div class="row-between"><div><h4>${item.partnerName}</h4><p>${formatDate(item.createdAt)} · ${item.status}</p></div><strong>${money(item.amount)}</strong></div></article>
      `).join('') : '<div class="empty-state"><strong>No pending settlement</strong>All settled.</div>'}
    </section>
  `;
}

function renderTransactions(limit = 6, source = state.transactions) {
  const txs = [...source].sort((a, b) => b.createdAt - a.createdAt).slice(0, limit);
  if (!txs.length) return '<div class="empty-state"><strong>No transactions yet</strong>Ride, top-up, or redeem to create history.</div>';
  return txs
    .map((tx) => {
      const isPositive = tx.amount > 0;
      const icon = tx.type === 'redeem' ? '−' : tx.type === 'topup' ? '＋' : tx.type === 'bonus' ? '★' : '₨';
      return `
      <div class="transaction">
        <div class="tx-icon">${icon}</div>
        <div>
          <div class="tx-title">${tx.title}</div>
          <div class="tx-sub">${tx.subtitle} · ${formatDate(tx.createdAt)}</div>
        </div>
        <div class="tx-amount ${isPositive ? 'positive' : 'negative'}">${isPositive ? '+' : ''}${money(tx.amount)}</div>
      </div>
    `;
    })
    .join('');
}

function renderRuleRow(label, value) {
  return `<div class="table-row"><span>${label}</span><strong>${value}</strong></div>`;
}

function option(value, label, selected) {
  return `<option value="${value}" ${value === selected ? 'selected' : ''}>${label}</option>`;
}

function formatDate(timestamp) {
  const date = new Date(timestamp);
  const now = new Date();
  if (date.toDateString() === now.toDateString()) {
    return date.toLocaleTimeString('en-NP', { hour: '2-digit', minute: '2-digit' });
  }
  return date.toLocaleDateString('en-NP', { month: 'short', day: 'numeric' });
}

function projectMonthlyEarning() {
  const motoFareLow = 25 * 100 * 26;
  const motoFareHigh = 27 * 100 * 30;
  const taxiFareLow = 15 * 400 * 26;
  const taxiFareHigh = 20 * 400 * 30;

  const calc = (fare, type) => {
    const fee = fare * (state.settings.feeRates[type] / 100);
    return fee * (state.settings.rewardShares[type] / 100);
  };

  return {
    moto: {
      rewardLow: calc(motoFareLow, 'moto'),
      rewardHigh: calc(motoFareHigh, 'moto'),
    },
    taxi: {
      rewardLow: calc(taxiFareLow, 'taxi'),
      rewardHigh: calc(taxiFareHigh, 'taxi'),
    },
  };
}

function calculateRideReward(vehicleType, fare) {
  const type = vehicleType || 'moto';
  const feeRate = Number(state.settings.feeRates[type] || 3);
  const rewardShare = Number(state.settings.rewardShares[type] || 15);
  const partnerFee = fare * (feeRate / 100);
  const rewardValue = partnerFee * (rewardShare / 100);
  const officeIncome = partnerFee - rewardValue;
  return { partnerFee, rewardValue, officeIncome, feeRate, rewardShare };
}

function completeRide(vehicleType = state.driver.vehicleType, fare = vehicleType === 'taxi' ? 400 : 100) {
  const amount = Number(fare) || 100;
  const result = calculateRideReward(vehicleType, amount);

  state.driver.vehicleType = vehicleType;
  state.driver.driverType = vehicleType === 'fleet' ? 'Fleet Moto' : vehicleType === 'taxi' ? 'Taxi Aggregate' : vehicleType === 'moto' ? 'Moto Aggregate' : vehicleType;
  state.driver.ridesToday += 1;
  state.driver.ridesMonth += 1;
  state.driver.fareToday += amount;
  state.driver.fareMonth += amount;
  state.driver.completionPoints += 1;

  const isFleetLocked = vehicleType === 'fleet' && state.driver.fareToday < state.settings.fleetDailyTarget;
  if (isFleetLocked) {
    state.driver.lockedBonus += result.rewardValue;
  } else {
    state.driver.rewardBalance += result.rewardValue;
  }

  const tx = {
    id: uniqueId('T'),
    type: 'reward',
    title: isFleetLocked ? 'Fleet reward locked' : 'Ride reward added',
    subtitle: `${titleCase(vehicleType)} ride · fare ${money(amount)} · partner fee ${money(result.partnerFee)} · reward ${result.rewardShare}%`,
    amount: result.rewardValue,
    createdAt: Date.now(),
  };
  state.transactions.push(tx);
  saveState();

  openModal(`
    <p class="eyebrow">Ride completed 🎉</p>
    <h2>${isFleetLocked ? 'Reward locked until target' : `+${money(result.rewardValue)} earned`}</h2>
    <div class="table-like">
      ${renderRuleRow('Fare', money(amount))}
      ${renderRuleRow('Partner fee', `${money(result.partnerFee)} (${result.feeRate}%)`)}
      ${renderRuleRow('Reward share', `${money(result.rewardValue)} (${result.rewardShare}% of fee)`)}
      ${renderRuleRow('Office income', money(result.officeIncome))}
      ${renderRuleRow('Coins value', `${coinsFromRupees(result.rewardValue)} coins`)}
    </div>
    <div class="btn-row">
      <button class="primary" data-modal-goto="redeem" type="button">View Wallet</button>
      <button class="ghost" data-modal-close type="button">Continue</button>
    </div>
  `);
  render();
}

function titleCase(value) {
  return String(value || '').charAt(0).toUpperCase() + String(value || '').slice(1);
}

function redeemDirect(reward) {
  if (reward.amount < state.settings.minRedeem) {
    showToast(`Minimum redeem is ${money(state.settings.minRedeem)}.`);
    return;
  }
  if (totalBalance() < reward.amount) {
    showToast('Not enough wallet balance yet. Complete more rides or top up.');
    return;
  }

  const used = deductFromWallet(reward.amount);
  state.transactions.push({
    id: uniqueId('T'),
    type: 'redeem',
    title: `${reward.title} redeemed`,
    subtitle: `Office processed · reward used ${money(used.rewardUsed)} · top-up used ${money(used.topupUsed)}`,
    amount: -reward.amount,
    createdAt: Date.now(),
  });
  saveState();
  render();
  showToast(`${reward.title} redeemed successfully.`);
}

function createRedeemCode(reward) {
  if (reward.amount < state.settings.minRedeem) {
    showToast(`Minimum redeem is ${money(state.settings.minRedeem)}.`);
    return;
  }
  if (totalBalance() < reward.amount) {
    showToast('Not enough wallet balance yet. Complete more rides or top up.');
    return;
  }

  const activePartners = state.partners.filter((p) => p.status === 'Active' && (p.category === reward.category || reward.category === 'Groceries'));
  const partnerOptions = activePartners
    .map((p) => `<option value="${p.id}">${p.name} · ${p.area}</option>`)
    .join('');

  openModal(`
    <p class="eyebrow">Create redeem code</p>
    <h2>${reward.title}</h2>
    <p class="small muted">Choose a valid partner. The driver shows this code to the merchant portal.</p>
    <form class="form-grid" id="createCodeForm">
      <input type="hidden" name="rewardId" value="${reward.id}" />
      <div class="form-row">
        <label>Partner</label>
        <select name="partnerId" required>${partnerOptions || '<option value="">No active partner available</option>'}</select>
      </div>
      <div class="form-row">
        <label>Amount</label>
        <input name="amount" type="number" min="${state.settings.minRedeem}" max="${Math.floor(totalBalance())}" value="${reward.amount}" />
      </div>
      <button class="primary wide" type="submit" ${partnerOptions ? '' : 'disabled'}>Generate Code</button>
    </form>
  `);
}

function generateCode(rewardId, partnerId, amount) {
  const reward = state.rewards.find((item) => item.id === rewardId);
  const partner = state.partners.find((item) => item.id === partnerId);
  const value = Number(amount) || reward.amount;
  if (!reward || !partner || totalBalance() < value) {
    showToast('Could not create redeem code. Check balance and partner.');
    return;
  }
  const code = `RC-${Math.floor(1000 + Math.random() * 9000)}`;
  const item = {
    id: uniqueId('QR'),
    code,
    rewardId,
    title: reward.title,
    partnerId,
    partnerName: partner.name,
    amount: value,
    status: 'Pending',
    createdAt: Date.now(),
    expiresAt: Date.now() + 5 * 60 * 1000,
  };
  state.pendingRedemptions.push(item);
  saveState();
  closeModal();
  openModal(`
    <p class="eyebrow">Redeem code ready</p>
    <h2>Show this to ${partner.name}</h2>
    <div class="qr-box">
      <div class="fake-qr"></div>
      <div class="qr-code">${code}</div>
    </div>
    <div class="table-like" style="margin-top:14px">
      ${renderRuleRow('Amount', money(value))}
      ${renderRuleRow('Partner', partner.name)}
      ${renderRuleRow('Category', reward.category)}
    </div>
    <div class="btn-row">
      <button class="primary" data-modal-mode="partner" type="button">Open Partner Scan</button>
      <button class="ghost" data-modal-close type="button">Done</button>
    </div>
  `);
  render();
}

function checkCode(code) {
  const item = state.pendingRedemptions.find((entry) => entry.code.toUpperCase() === String(code || '').trim().toUpperCase() && entry.status === 'Pending');
  if (!item) {
    showToast('Invalid or already used code.');
    return;
  }
  openModal(`
    <p class="eyebrow">Code valid</p>
    <h2>Confirm redemption</h2>
    <div class="table-like">
      ${renderRuleRow('Driver', `${state.driver.name} · ${state.driver.id}`)}
      ${renderRuleRow('Partner', item.partnerName)}
      ${renderRuleRow('Reward', item.title)}
      ${renderRuleRow('Amount', money(item.amount))}
      ${renderRuleRow('Available', money(totalBalance()))}
    </div>
    <div class="btn-row">
      <button class="success" data-action="confirmCode" data-code="${item.code}" type="button">Confirm</button>
      <button class="ghost" data-modal-close type="button">Cancel</button>
    </div>
  `);
}

function confirmCode(code) {
  const item = state.pendingRedemptions.find((entry) => entry.code === code && entry.status === 'Pending');
  if (!item) {
    showToast('Code not found.');
    return;
  }
  if (totalBalance() < item.amount) {
    showToast('Driver balance is no longer enough.');
    return;
  }
  const used = deductFromWallet(item.amount);
  item.status = 'Confirmed';
  item.confirmedAt = Date.now();
  state.transactions.push({
    id: uniqueId('T'),
    type: 'redeem',
    title: `${item.title} confirmed`,
    subtitle: `${item.partnerName} · reward used ${money(used.rewardUsed)} · top-up used ${money(used.topupUsed)}`,
    amount: -item.amount,
    createdAt: Date.now(),
  });
  state.settlements.push({
    id: uniqueId('S'),
    partnerId: item.partnerId,
    partnerName: item.partnerName,
    amount: item.amount,
    status: 'Pending',
    createdAt: Date.now(),
  });
  saveState();
  closeModal();
  showToast(`Confirmed. Settlement due: ${money(item.amount)}.`);
  render();
}

function deductFromWallet(amount) {
  let remaining = Number(amount) || 0;
  const rewardUsed = Math.min(state.driver.rewardBalance, remaining);
  state.driver.rewardBalance -= rewardUsed;
  remaining -= rewardUsed;
  const topupUsed = Math.min(state.driver.topupBalance, remaining);
  state.driver.topupBalance -= topupUsed;
  remaining -= topupUsed;
  return { rewardUsed, topupUsed };
}

function addTopup(formData) {
  const amount = Number(formData.get('amount') || 0);
  const walletType = formData.get('walletType');
  const method = formData.get('method');
  const reference = formData.get('reference') || 'manual-entry';
  if (amount <= 0) {
    showToast('Enter a valid amount.');
    return;
  }
  if (walletType === 'reward') state.driver.rewardBalance += amount;
  if (walletType === 'topup') state.driver.topupBalance += amount;
  if (walletType === 'locked') state.driver.lockedBonus += amount;

  state.transactions.push({
    id: uniqueId('T'),
    type: walletType === 'topup' ? 'topup' : 'bonus',
    title: walletType === 'topup' ? 'Company top-up added' : 'Admin reward added',
    subtitle: `${method} · reference ${reference}`,
    amount,
    createdAt: Date.now(),
  });
  saveState();
  showToast(`${money(amount)} added to ${walletType} balance.`);
  render();
}

function saveSettings(formData) {
  const setNumber = (key, fallback) => Number(formData.get(key) || fallback);
  state.settings.feeRates.moto = setNumber('fee_moto', state.settings.feeRates.moto);
  state.settings.feeRates.taxi = setNumber('fee_taxi', state.settings.feeRates.taxi);
  state.settings.feeRates.courier = setNumber('fee_courier', state.settings.feeRates.courier);
  state.settings.feeRates.delivery = setNumber('fee_delivery', state.settings.feeRates.delivery);
  state.settings.feeRates.fleet = setNumber('fee_fleet', state.settings.feeRates.fleet);
  state.settings.rewardShares.moto = setNumber('share_moto', state.settings.rewardShares.moto);
  state.settings.rewardShares.taxi = setNumber('share_taxi', state.settings.rewardShares.taxi);
  state.settings.rewardShares.courier = setNumber('share_courier', state.settings.rewardShares.courier);
  state.settings.rewardShares.delivery = setNumber('share_delivery', state.settings.rewardShares.delivery);
  state.settings.rewardShares.fleet = setNumber('share_fleet', state.settings.rewardShares.fleet);
  state.settings.coinPerRupee = setNumber('coinPerRupee', state.settings.coinPerRupee);
  state.settings.fleetDailyTarget = setNumber('fleetDailyTarget', state.settings.fleetDailyTarget);
  state.settings.minRedeem = setNumber('minRedeem', state.settings.minRedeem);
  state.settings.maxRewardRedeemDay = setNumber('maxRewardRedeemDay', state.settings.maxRewardRedeemDay);
  state.settings.maxTopupRedeemDay = setNumber('maxTopupRedeemDay', state.settings.maxTopupRedeemDay);
  state.settings.rewardExpiryDays = setNumber('rewardExpiryDays', state.settings.rewardExpiryDays);
  saveState();
  showToast('Fee, reward, and redemption rules saved.');
  render();
}

function addPartner(formData) {
  const category = formData.get('category');
  const icon = { Fuel: '⛽', Groceries: '🛒', Food: '🍛', Wash: '🧼', Garage: '🔧' }[category] || '⌖';
  state.partners.push({
    id: uniqueId('P'),
    name: formData.get('name'),
    category,
    area: formData.get('area'),
    contact: 'Not added',
    discount: Number(formData.get('discount') || 0),
    status: 'Active',
    icon,
    x: Math.floor(18 + Math.random() * 64),
    y: Math.floor(22 + Math.random() * 58),
    limit: Number(formData.get('limit') || 1000),
  });
  saveState();
  showToast('Partner added as active.');
  render();
}

function togglePartner(id) {
  const partner = state.partners.find((item) => item.id === id);
  if (!partner) return;
  partner.status = partner.status === 'Active' ? 'Paused' : 'Active';
  saveState();
  showToast(`${partner.name} is now ${partner.status}.`);
  render();
}

function deletePartner(id) {
  state.partners = state.partners.filter((item) => item.id !== id);
  saveState();
  showToast('Partner deleted from demo.');
  render();
}

function addOfferModal() {
  openModal(`
    <p class="eyebrow">Create offer</p>
    <h2>New driver offer</h2>
    <form class="form-grid" id="offerForm">
      <div class="form-row"><label>Offer title</label><input name="title" placeholder="Sunday Double Rewards" required /></div>
      <div class="two-col">
        <div class="form-row"><label>Driver type</label><select name="driverType"><option>All</option><option>Moto/Fleet</option><option>Taxi</option><option>Courier</option></select></div>
        <div class="form-row"><label>Reward Rs.</label><input name="reward" type="number" value="100" min="1" /></div>
      </div>
      <div class="form-row"><label>Requirement</label><textarea name="requirement" placeholder="Complete 100 rides this week"></textarea></div>
      <button class="primary wide" type="submit">Save Offer</button>
    </form>
  `);
}

function addOffer(formData) {
  state.offers.push({
    id: uniqueId('O'),
    title: formData.get('title'),
    type: 'Custom',
    driverType: formData.get('driverType'),
    reward: Number(formData.get('reward') || 0),
    requirement: formData.get('requirement') || 'Custom office offer',
    status: 'Active',
  });
  saveState();
  closeModal();
  showToast('Offer added.');
  render();
}

function markSettled() {
  state.settlements.forEach((item) => {
    if (item.status === 'Pending') item.status = 'Settled';
  });
  saveState();
  showToast('All pending settlements marked as settled.');
  render();
}

function exportData() {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  downloadBlob(blob, `driver-essentials-wallet-${Date.now()}.json`);
}

function exportCsv() {
  const rows = [['ID', 'Type', 'Title', 'Subtitle', 'Amount', 'Date']];
  state.transactions.forEach((tx) => {
    rows.push([tx.id, tx.type, tx.title, tx.subtitle, tx.amount, new Date(tx.createdAt).toISOString()]);
  });
  const csv = rows.map((row) => row.map((cell) => `"${String(cell).replaceAll('"', '""')}"`).join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv' });
  downloadBlob(blob, `wallet-transactions-${Date.now()}.csv`);
}

function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function resetDemo() {
  localStorage.removeItem(STORAGE_KEY);
  state = structuredClone(defaultState);
  categoryFilter = 'All';
  partnerFilter = 'All';
  closeModal();
  showToast('Demo data reset.');
  render();
  document.querySelectorAll('.mode-btn').forEach((btn) => btn.classList.toggle('active', btn.dataset.mode === state.mode));
}

function uniqueId(prefix) {
  return `${prefix}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
}

function attachScreenEvents() {
  bottomNav.querySelectorAll('[data-screen]').forEach((btn) => {
    btn.addEventListener('click', () => setScreen(btn.dataset.screen));
  });

  app.querySelectorAll('[data-goto]').forEach((btn) => {
    btn.addEventListener('click', () => setScreen(btn.dataset.goto));
  });

  app.querySelectorAll('[data-filter-category]').forEach((btn) => {
    btn.addEventListener('click', () => {
      categoryFilter = btn.dataset.filterCategory;
      render();
    });
  });

  app.querySelectorAll('[data-filter-partner]').forEach((btn) => {
    btn.addEventListener('click', () => {
      partnerFilter = btn.dataset.filterPartner;
      render();
    });
  });

  const rideForm = document.getElementById('rideForm');
  if (rideForm) {
    rideForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const formData = new FormData(rideForm);
      completeRide(formData.get('vehicleType'), Number(formData.get('fare')));
    });
  }

  const settingsForm = document.getElementById('settingsForm');
  if (settingsForm) {
    settingsForm.addEventListener('submit', (event) => {
      event.preventDefault();
      saveSettings(new FormData(settingsForm));
    });
  }

  const topupForm = document.getElementById('topupForm');
  if (topupForm) {
    topupForm.addEventListener('submit', (event) => {
      event.preventDefault();
      addTopup(new FormData(topupForm));
    });
  }

  const partnerForm = document.getElementById('partnerForm');
  if (partnerForm) {
    partnerForm.addEventListener('submit', (event) => {
      event.preventDefault();
      addPartner(new FormData(partnerForm));
    });
  }

  const scanForm = document.getElementById('scanForm');
  if (scanForm) {
    scanForm.addEventListener('submit', (event) => {
      event.preventDefault();
      checkCode(new FormData(scanForm).get('code'));
    });
  }

  app.querySelectorAll('[data-action]').forEach((btn) => {
    btn.addEventListener('click', () => handleAction(btn));
  });
}

function handleAction(btn) {
  const action = btn.dataset.action;
  if (action === 'completeRide') return completeRide();
  if (action === 'redeemReward') {
    const reward = state.rewards.find((item) => item.id === btn.dataset.rewardId);
    if (!reward) return;
    return reward.partnerRequired ? createRedeemCode(reward) : redeemDirect(reward);
  }
  if (action === 'showRewardInfo') {
    const reward = state.rewards.find((item) => item.id === btn.dataset.rewardId);
    if (!reward) return;
    return openModal(`<p class="eyebrow">Reward details</p><h2>${reward.icon} ${reward.title}</h2><p>${reward.description}</p><div class="table-like">${renderRuleRow('Amount', money(reward.amount))}${renderRuleRow('Category', reward.category)}${renderRuleRow('Partner required', reward.partnerRequired ? 'Yes' : 'No')}</div>`);
  }
  if (action === 'partnerInfo') {
    const partner = state.partners.find((item) => item.id === btn.dataset.partnerId);
    if (!partner) return;
    return openModal(`<p class="eyebrow">Partner details</p><h2>${partner.icon} ${partner.name}</h2><div class="table-like">${renderRuleRow('Area', partner.area)}${renderRuleRow('Category', partner.category)}${renderRuleRow('Discount', `${partner.discount}%`)}${renderRuleRow('Status', partner.status)}${renderRuleRow('Daily limit', money(partner.limit))}</div>`);
  }
  if (action === 'openTopupRequest') return showToast('Demo: driver sends reference, admin adds top-up from Admin → Top-up.');
  if (action === 'resetDemo') {
    return openModal(`<p class="eyebrow">Reset demo</p><h2>Clear all local demo data?</h2><p class="small muted">This will reset wallet, partners, offers, settings, and transactions in this browser.</p><div class="btn-row"><button class="danger" data-modal-reset type="button">Reset</button><button class="ghost" data-modal-close type="button">Cancel</button></div>`);
  }
  if (action === 'exportData') return exportData();
  if (action === 'exportCsv') return exportCsv();
  if (action === 'togglePartner') return togglePartner(btn.dataset.partnerId);
  if (action === 'deletePartner') return deletePartner(btn.dataset.partnerId);
  if (action === 'addOfferModal') return addOfferModal();
  if (action === 'confirmCode') return confirmCode(btn.dataset.code);
  if (action === 'markSettled') return markSettled();
}

function attachGlobalEvents() {
  document.querySelectorAll('.mode-btn').forEach((btn) => {
    btn.addEventListener('click', () => setMode(btn.dataset.mode));
  });

  document.getElementById('quickRideBtn').addEventListener('click', () => completeRide());
  document.getElementById('openResetBtn').addEventListener('click', () => {
    openModal(`<p class="eyebrow">Demo tools</p><h2>Reset or export app data</h2><div class="btn-row"><button class="ghost" data-modal-export type="button">Export JSON</button><button class="danger" data-modal-reset type="button">Reset</button></div>`);
  });

  modalClose.addEventListener('click', closeModal);
  modalBackdrop.addEventListener('click', (event) => {
    if (event.target === modalBackdrop) closeModal();
  });

  modalContent.addEventListener('click', (event) => {
    const target = event.target.closest('button');
    if (!target) return;
    if (target.matches('[data-modal-close]')) closeModal();
    if (target.matches('[data-modal-reset]')) resetDemo();
    if (target.matches('[data-modal-export]')) exportData();
    if (target.matches('[data-modal-goto]')) {
      closeModal();
      setMode('driver');
      setScreen(target.dataset.modalGoto);
    }
    if (target.matches('[data-modal-mode]')) {
      closeModal();
      setMode(target.dataset.modalMode);
    }
    if (target.matches('[data-action="confirmCode"]')) confirmCode(target.dataset.code);
  });

  modalContent.addEventListener('submit', (event) => {
    event.preventDefault();
    const form = event.target;
    const data = new FormData(form);
    if (form.id === 'createCodeForm') {
      generateCode(data.get('rewardId'), data.get('partnerId'), data.get('amount'));
    }
    if (form.id === 'offerForm') {
      addOffer(data);
    }
  });
}

attachGlobalEvents();
updateTime();
setInterval(updateTime, 10000);
document.querySelectorAll('.mode-btn').forEach((btn) => btn.classList.toggle('active', btn.dataset.mode === state.mode));
render();
