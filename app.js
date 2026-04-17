// =============================================
//   GymPulse — Fitness Tracker App Logic
// =============================================

// ---- DATA: Weekly Workout Plan ----
const WORKOUT_PLAN = [
  {
    day: 'Monday',
    short: 'Mon',
    name: 'Chest & Triceps',
    emoji: '💪',
    duration: 55,
    tags: ['Push', 'Upper Body'],
    exercises: [
      {
        id: 'e1',
        name: 'Barbell Bench Press',
        muscle: 'Chest',
        sets: [
          { reps: '12 reps', weight: 'Warm-up weight' },
          { reps: '10 reps', weight: '60% 1RM' },
          { reps: '8 reps',  weight: '70% 1RM' },
          { reps: '6 reps',  weight: '80% 1RM' },
        ],
        emoji: '🏋️',
        videoId: 'rT7DgCr-3pg',
        desc: 'A compound movement targeting the pectorals, anterior deltoids, and triceps. Keep shoulder blades retracted and feet flat.',
        tips: '3–4 sets · Rest 90s between sets'
      },
      {
        id: 'e2',
        name: 'Incline Dumbbell Press',
        muscle: 'Upper Chest',
        sets: [
          { reps: '12 reps', weight: 'Moderate weight' },
          { reps: '10 reps', weight: 'Moderate weight' },
          { reps: '8 reps',  weight: 'Heavy weight' },
        ],
        emoji: '🔼',
        videoId: 'DbFgADa2PL8',
        desc: 'Targets the upper chest fibres. Set bench at 30–45°. Full range of motion.',
        tips: '3 sets · Rest 75s between sets'
      },
      {
        id: 'e3',
        name: 'Cable Chest Fly',
        muscle: 'Chest (Isolation)',
        sets: [
          { reps: '15 reps', weight: 'Light–moderate' },
          { reps: '12 reps', weight: 'Moderate' },
          { reps: '12 reps', weight: 'Moderate' },
        ],
        emoji: '🔗',
        videoId: 'Iwe6AmxVf7o',
        desc: 'Isolation movement for the chest. Keep a slight bend in the elbows throughout.',
        tips: '3 sets · Rest 60s'
      },
      {
        id: 'e4',
        name: 'Tricep Rope Pushdown',
        muscle: 'Triceps',
        sets: [
          { reps: '15 reps', weight: 'Moderate' },
          { reps: '12 reps', weight: 'Moderate–heavy' },
          { reps: '12 reps', weight: 'Moderate–heavy' },
        ],
        emoji: '⬇️',
        videoId: 'vB5OHsJ3EME',
        desc: 'Cable pushdown for tricep isolation. Keep elbows fixed, spread rope at bottom.',
        tips: '3 sets · Rest 60s'
      },
      {
        id: 'e5',
        name: 'Overhead Tricep Extension',
        muscle: 'Triceps (Long Head)',
        sets: [
          { reps: '12 reps', weight: 'Moderate' },
          { reps: '10 reps', weight: 'Moderate–heavy' },
          { reps: '10 reps', weight: 'Moderate–heavy' },
        ],
        emoji: '🔝',
        videoId: 'YbX7Wd8jQ-Q',
        desc: 'Stretches and strengthens the long head of the tricep. Use EZ bar or dumbbell.',
        tips: '3 sets · Rest 60s'
      }
    ]
  },
  {
    day: 'Tuesday',
    short: 'Tue',
    name: 'Back & Biceps',
    emoji: '🦾',
    duration: 60,
    tags: ['Pull', 'Upper Body'],
    exercises: [
      {
        id: 'e6',
        name: 'Deadlift',
        muscle: 'Back, Hamstrings, Glutes',
        sets: [
          { reps: '8 reps',  weight: 'Moderate (warm-up)' },
          { reps: '6 reps',  weight: '75% 1RM' },
          { reps: '4 reps',  weight: '85% 1RM' },
        ],
        emoji: '🏋️',
        videoId: 'op9kVnSso6Q',
        desc: 'King of compound lifts. Keep back neutral, drive through heels, hip hinge.',
        tips: '3 sets · Rest 2–3 min'
      },
      {
        id: 'e7',
        name: 'Lat Pulldown',
        muscle: 'Lats, Biceps',
        sets: [
          { reps: '12 reps', weight: 'Moderate' },
          { reps: '10 reps', weight: 'Moderate–heavy' },
          { reps: '10 reps', weight: 'Moderate–heavy' },
          { reps: '8 reps',  weight: 'Heavy' },
        ],
        emoji: '⬇️',
        videoId: 'CAwf7n6Luuc',
        desc: 'Pull bar to upper chest. Lean slightly back, retract shoulder blades.',
        tips: '4 sets · Rest 75s'
      },
      {
        id: 'e8',
        name: 'Seated Cable Row',
        muscle: 'Mid Back, Rhomboids',
        sets: [
          { reps: '12 reps', weight: 'Moderate' },
          { reps: '10 reps', weight: 'Moderate–heavy' },
          { reps: '10 reps', weight: 'Moderate–heavy' },
        ],
        emoji: '🚣',
        videoId: 'GZbfZ033f74',
        desc: 'Squeeze shoulder blades at the end of each rep. Keep torso upright.',
        tips: '3 sets · Rest 75s'
      },
      {
        id: 'e9',
        name: 'Barbell Bicep Curl',
        muscle: 'Biceps',
        sets: [
          { reps: '12 reps', weight: 'Moderate' },
          { reps: '10 reps', weight: 'Moderate–heavy' },
          { reps: '10 reps', weight: 'Moderate–heavy' },
        ],
        emoji: '💪',
        videoId: 'kwG2ipFZ2IE',
        desc: 'Classic bicep builder. Keep elbows fixed at sides, full extension at bottom.',
        tips: '3 sets · Rest 60s'
      }
    ]
  },
  {
    day: 'Wednesday',
    short: 'Wed',
    name: 'Legs Day 🔥',
    emoji: '🦵',
    duration: 65,
    tags: ['Lower Body', 'Compound'],
    exercises: [
      {
        id: 'e10',
        name: 'Barbell Back Squat',
        muscle: 'Quads, Glutes, Hamstrings',
        sets: [
          { reps: '10 reps', weight: 'Warm-up' },
          { reps: '8 reps',  weight: '70% 1RM' },
          { reps: '6 reps',  weight: '80% 1RM' },
          { reps: '6 reps',  weight: '80% 1RM' },
        ],
        emoji: '🏋️',
        videoId: 'ultWZbUMPL8',
        desc: 'The king of leg exercises. Depth to parallel or below. Keep chest up, knees tracking toes.',
        tips: '4 sets · Rest 2 min'
      },
      {
        id: 'e11',
        name: 'Romanian Deadlift',
        muscle: 'Hamstrings, Glutes',
        sets: [
          { reps: '12 reps', weight: 'Moderate' },
          { reps: '10 reps', weight: 'Moderate–heavy' },
          { reps: '10 reps', weight: 'Moderate–heavy' },
        ],
        emoji: '🦵',
        videoId: 'JCXUYuzwNrM',
        desc: 'Hip hinge movement that targets the posterior chain. Keep back neutral throughout.',
        tips: '3 sets · Rest 90s'
      },
      {
        id: 'e12',
        name: 'Leg Press',
        muscle: 'Quads, Glutes',
        sets: [
          { reps: '15 reps', weight: 'Moderate' },
          { reps: '12 reps', weight: 'Moderate–heavy' },
          { reps: '12 reps', weight: 'Heavy' },
        ],
        emoji: '🔩',
        videoId: 'IZxyjW7MPJQ',
        desc: 'Machine compound movement. Don\'t lock knees at top. Feet shoulder-width.',
        tips: '3 sets · Rest 90s'
      },
      {
        id: 'e13',
        name: 'Standing Calf Raise',
        muscle: 'Calves',
        sets: [
          { reps: '20 reps', weight: 'Body weight' },
          { reps: '15 reps', weight: 'With weight' },
          { reps: '15 reps', weight: 'With weight' },
        ],
        emoji: '🦶',
        videoId: 'gwLzBJYoWlI',
        desc: 'Full range of motion. Pause at top for peak contraction.',
        tips: '3 sets · Rest 60s'
      }
    ]
  },
  {
    day: 'Thursday',
    short: 'Thu',
    name: 'Rest & Recovery',
    emoji: '😴',
    duration: 0,
    tags: ['Rest', 'Stretching'],
    isRest: true,
    exercises: []
  },
  {
    day: 'Friday',
    short: 'Fri',
    name: 'Shoulders & Abs',
    emoji: '🔱',
    duration: 50,
    tags: ['Push', 'Core'],
    exercises: [
      {
        id: 'e14',
        name: 'Overhead Press (BB)',
        muscle: 'Deltoids, Triceps',
        sets: [
          { reps: '10 reps', weight: 'Moderate' },
          { reps: '8 reps',  weight: '70% 1RM' },
          { reps: '6 reps',  weight: '80% 1RM' },
        ],
        emoji: '🔼',
        videoId: '2yjwXTZQDDI',
        desc: 'Primary shoulder compound. Press bar straight up overhead. Keep core braced.',
        tips: '3 sets · Rest 90s'
      },
      {
        id: 'e15',
        name: 'Lateral Raise',
        muscle: 'Side Delts',
        sets: [
          { reps: '15 reps', weight: 'Light–moderate' },
          { reps: '12 reps', weight: 'Moderate' },
          { reps: '12 reps', weight: 'Moderate' },
        ],
        emoji: '🦅',
        videoId: 'kDqklk1ZESo',
        desc: 'Isolation for lateral deltoids. Slight elbow bend, raise to shoulder height.',
        tips: '3 sets · Rest 60s'
      },
      {
        id: 'e16',
        name: 'Face Pull',
        muscle: 'Rear Delts, Rotator Cuff',
        sets: [
          { reps: '15 reps', weight: 'Light–moderate' },
          { reps: '15 reps', weight: 'Light–moderate' },
          { reps: '15 reps', weight: 'Light–moderate' },
        ],
        emoji: '🎯',
        videoId: 'rep-qVOkqgk',
        desc: 'Essential for shoulder health and posture. Pull to face height, elbows high.',
        tips: '3 sets · Rest 60s'
      },
      {
        id: 'e17',
        name: 'Plank Hold',
        muscle: 'Core, Transversus Abdominis',
        sets: [
          { reps: '45 sec', weight: 'Bodyweight' },
          { reps: '45 sec', weight: 'Bodyweight' },
          { reps: '60 sec', weight: 'Bodyweight' },
        ],
        emoji: '⬛',
        videoId: 'pSHjTRCQxIw',
        desc: 'Maintain rigid body line from head to heels. Breathe steadily.',
        tips: '3 sets · Rest 45s'
      },
      {
        id: 'e18',
        name: 'Cable Crunch',
        muscle: 'Abs',
        sets: [
          { reps: '15 reps', weight: 'Moderate' },
          { reps: '12 reps', weight: 'Moderate–heavy' },
          { reps: '12 reps', weight: 'Moderate–heavy' },
        ],
        emoji: '🌀',
        videoId: 'AV5PHwSJj4g',
        desc: 'Kneel and pull rope down, crunching abs. Resist weight on return.',
        tips: '3 sets · Rest 60s'
      }
    ]
  },
  {
    day: 'Saturday',
    short: 'Sat',
    name: 'Full Body HIIT',
    emoji: '⚡',
    duration: 45,
    tags: ['HIIT', 'Cardio', 'Full Body'],
    exercises: [
      {
        id: 'e19',
        name: 'Kettlebell Swing',
        muscle: 'Glutes, Hamstrings, Core',
        sets: [
          { reps: '20 reps', weight: 'Moderate KB' },
          { reps: '20 reps', weight: 'Moderate KB' },
          { reps: '15 reps', weight: 'Heavy KB' },
        ],
        emoji: '🔔',
        videoId: 'YSxHifyI6s8',
        desc: 'Explosive hip hinge. Drive hips forward to swing KB to shoulder height.',
        tips: '3 sets · 30s rest'
      },
      {
        id: 'e20',
        name: 'Box Jump',
        muscle: 'Quads, Glutes, Power',
        sets: [
          { reps: '10 reps', weight: 'Bodyweight' },
          { reps: '10 reps', weight: 'Bodyweight' },
          { reps: '8 reps',  weight: 'Bodyweight' },
        ],
        emoji: '📦',
        videoId: '__FGnKHBMrc',
        desc: 'Explosive plyometric. Land softly with knees bent. Step down, never jump down.',
        tips: '3 sets · 60s rest'
      },
      {
        id: 'e21',
        name: 'Battle Ropes',
        muscle: 'Shoulders, Core, Cardio',
        sets: [
          { reps: '30 sec', weight: 'Max effort' },
          { reps: '30 sec', weight: 'Max effort' },
          { reps: '30 sec', weight: 'Max effort' },
        ],
        emoji: '〰️',
        videoId: 'SfEoNQMVP4Y',
        desc: 'Alternating waves. Keep core braced, knees slightly bent.',
        tips: '3 rounds · 30s rest'
      },
      {
        id: 'e22',
        name: 'Burpees',
        muscle: 'Full Body, Cardio',
        sets: [
          { reps: '10 reps', weight: 'Bodyweight' },
          { reps: '10 reps', weight: 'Bodyweight' },
          { reps: '8 reps',  weight: 'Bodyweight' },
        ],
        emoji: '💥',
        videoId: 'dZgVxmf6jkA',
        desc: 'Full-body explosive movement. Squat, plank, push-up, jump. Keep fast pace.',
        tips: '3 sets · 45s rest'
      }
    ]
  },
  {
    day: 'Sunday',
    short: 'Sun',
    name: 'Rest & Mobility',
    emoji: '🧘',
    duration: 0,
    tags: ['Rest', 'Yoga', 'Mobility'],
    isRest: true,
    exercises: []
  }
];

// =============================================
//   STATE
// =============================================
const WEEK_DAYS = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
const today = new Date();
const todayName = WEEK_DAYS[today.getDay()];
const todayPlan = WORKOUT_PLAN.find(w => w.day === todayName) || WORKOUT_PLAN[0];

// localStorage helpers
function getState() {
  return JSON.parse(localStorage.getItem('gymPulseState') || '{}');
}
function saveState(state) {
  localStorage.setItem('gymPulseState', JSON.stringify(state));
}

// Initialize state if empty
function initState() {
  const s = getState();
  if (!s.completedWorkouts)   s.completedWorkouts = [];
  if (!s.setProgress)         s.setProgress = {};
  if (!s.exerciseProgress)    s.exerciseProgress = {};
  saveState(s);
  return s;
}

let state = initState();
let currentPage = 'dashboard';

// =============================================
//   NAV
// =============================================
function navigateTo(page) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  document.getElementById('page-' + page).classList.add('active');
  document.getElementById('nav-' + page).classList.add('active');
  currentPage = page;
  // Close sidebar on mobile
  document.getElementById('sidebar').classList.remove('open');

  if (page === 'today')    renderTodayWorkout();
  if (page === 'schedule') renderSchedule();
  if (page === 'history')  renderHistory();
  if (page === 'dashboard') renderDashboard();
}

document.querySelectorAll('.nav-item').forEach(item => {
  item.addEventListener('click', e => {
    e.preventDefault();
    navigateTo(item.dataset.page);
  });
});

// Mobile menu toggle
document.getElementById('menuBtn').addEventListener('click', () => {
  document.getElementById('sidebar').classList.toggle('open');
});

// =============================================
//   DASHBOARD
// =============================================
function renderDashboard() {
  // Date display
  const options = { weekday:'long', year:'numeric', month:'long', day:'numeric' };
  document.getElementById('currentDate').textContent = today.toLocaleDateString('en-IN', options);

  // Greeting
  const hour = today.getHours();
  let greet = 'Good Morning';
  if (hour >= 12 && hour < 17) greet = 'Good Afternoon';
  else if (hour >= 17) greet = 'Good Evening';
  document.querySelector('#page-dashboard .page-title').textContent = `${greet}, John! 💪`;

  // Stats
  const completed = state.completedWorkouts || [];
  const totalSets = Object.values(state.setProgress || {})
    .reduce((acc, sets) => acc + Object.values(sets).filter(Boolean).length, 0);

  document.getElementById('workoutsDone').textContent  = completed.length;
  document.getElementById('streakCount').textContent   = computeStreak();
  document.getElementById('totalMinutes').textContent  = completed.reduce((a, c) => {
    const p = WORKOUT_PLAN.find(w => w.day === c.day);
    return a + (p ? p.duration : 0);
  }, 0);
  document.getElementById('setsCompleted').textContent = totalSets;

  // Week grid
  renderWeekGrid();

  // Today Preview
  renderTodayPreview();
}

function computeStreak() {
  const completed = state.completedWorkouts || [];
  const dateSet = new Set(completed.map(c => c.date));
  let streak = 0;
  const d = new Date();
  while (true) {
    const dateStr = d.toISOString().split('T')[0];
    const plan = WORKOUT_PLAN.find(w => w.day === WEEK_DAYS[d.getDay()]);
    if (plan && plan.isRest) { d.setDate(d.getDate() - 1); continue; }
    if (dateSet.has(dateStr)) { streak++; d.setDate(d.getDate() - 1); }
    else break;
  }
  return streak;
}

function renderWeekGrid() {
  const grid = document.getElementById('weekGrid');
  const completed = state.completedWorkouts || [];
  const completedDates = new Set(completed.map(c => c.date));

  const startOfWeek = new Date(today);
  startOfWeek.setDate(today.getDate() - today.getDay()); // Sunday

  grid.innerHTML = '';
  for (let i = 0; i < 7; i++) {
    const d = new Date(startOfWeek);
    d.setDate(startOfWeek.getDate() + i);
    const dateStr = d.toISOString().split('T')[0];
    const dayName = WEEK_DAYS[d.getDay()];
    const plan = WORKOUT_PLAN.find(w => w.day === dayName);
    const isTodayDay = d.toDateString() === today.toDateString();
    const isDone = completedDates.has(dateStr);
    const isRest = plan && plan.isRest;

    const el = document.createElement('div');
    el.className = 'week-day' + (isTodayDay ? ' today' : '') + (isDone ? ' done' : '') + (isRest ? ' rest' : '');

    const dayLabels = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
    el.innerHTML = `
      <div class="day-label">${dayLabels[d.getDay()]}</div>
      <div class="day-num">${d.getDate()}</div>
      <div class="day-status">${isRest ? '😴' : isDone ? '✅' : isTodayDay ? '🔥' : '○'}</div>
    `;
    grid.appendChild(el);
  }
}

function renderTodayPreview() {
  const preview = document.getElementById('todayPreview');
  const completed = state.completedWorkouts || [];
  const todayStr = today.toISOString().split('T')[0];
  const isDone = completed.some(c => c.date === todayStr);

  if (todayPlan.isRest) {
    preview.innerHTML = `
      <div class="preview-icon">${todayPlan.emoji}</div>
      <div class="preview-info">
        <h3>${todayPlan.name}</h3>
        <div class="preview-meta">
          <span class="preview-tag">💤 Rest Day</span>
          <span class="preview-tag">Focus on recovery & sleep</span>
        </div>
      </div>
    `;
    return;
  }

  preview.innerHTML = `
    <div class="preview-icon">${todayPlan.emoji}</div>
    <div class="preview-info">
      <h3>${todayPlan.name}</h3>
      <div class="preview-meta">
        <span class="preview-tag">⏱ ${todayPlan.duration} min</span>
        <span class="preview-tag">🏋️ ${todayPlan.exercises.length} exercises</span>
        ${todayPlan.tags.map(t => `<span class="preview-tag">${t}</span>`).join('')}
        ${isDone ? '<span class="preview-tag" style="color:var(--green);border-color:var(--green);background:rgba(16,185,129,0.1)">✅ Completed!</span>' : ''}
      </div>
    </div>
    <div class="preview-arrow">→</div>
  `;

  preview.onclick = () => navigateTo('today');
}

// =============================================
//   TODAY'S WORKOUT
// =============================================
function renderTodayWorkout() {
  document.getElementById('todayWorkoutTitle').textContent = `${todayPlan.emoji} ${todayPlan.name}`;
  document.getElementById('todayWorkoutSubtitle').textContent =
    todayPlan.isRest ? '🌿 Rest day. Stretch, recover, hydrate.' :
    `${todayPlan.exercises.length} exercises · ${todayPlan.duration} minutes · Stay focused!`;

  const list = document.getElementById('exerciseList');
  const todayStr = today.toISOString().split('T')[0];
  const completed = state.completedWorkouts || [];
  const isDone = completed.some(c => c.date === todayStr);

  const btn = document.getElementById('completeWorkoutBtn');
  btn.textContent = isDone ? '✅ Completed!' : 'Mark Complete ✅';
  btn.className = 'complete-workout-btn' + (isDone ? ' completed-btn' : '');

  if (todayPlan.isRest) {
    list.innerHTML = `
      <div style="text-align:center;padding:60px 20px;">
        <div style="font-size:4rem;margin-bottom:16px;">${todayPlan.emoji}</div>
        <h2 style="font-family:'Outfit',sans-serif;font-size:1.5rem;margin-bottom:8px;">${todayPlan.name}</h2>
        <p style="color:var(--text2);max-width:400px;margin:0 auto;">
          Rest days are as important as workout days. Hydrate well, get 8 hours of sleep, and consider light stretching or yoga.
        </p>
      </div>
    `;
    return;
  }

  list.innerHTML = '';
  todayPlan.exercises.forEach(ex => renderExerciseCard(ex, list, todayStr));
}

function renderExerciseCard(ex, container, dateStr) {
  const stateKey = `${dateStr}_${ex.id}`;
  const setData  = (state.setProgress || {})[stateKey] || {};
  const doneSets = ex.sets.filter((_, i) => setData[i]).length;
  const allDone  = doneSets === ex.sets.length;

  const exDone = (state.exerciseProgress || {})[stateKey] || false;

  const card = document.createElement('div');
  card.className = 'exercise-card' + (allDone || exDone ? ' completed-ex' : '');
  card.id = 'card-' + ex.id;

  card.innerHTML = `
    <div class="exercise-header" id="header-${ex.id}">
      <div class="exercise-thumb" id="thumb-${ex.id}" title="Watch demo video">
        <span style="font-size:1.8rem">${ex.emoji}</span>
        <div class="play-overlay">▶</div>
      </div>
      <div class="exercise-info">
        <div class="exercise-name">${ex.name}</div>
        <div class="exercise-meta">
          <span class="ex-tag">🎯 ${ex.muscle}</span>
          <span class="ex-tag">📦 ${ex.sets.length} sets</span>
          <span class="ex-tag">💡 ${ex.tips}</span>
        </div>
      </div>
      <div class="exercise-actions">
        <button class="btn-video" id="vid-${ex.id}">▶ Watch Demo</button>
        <div class="exercise-check ${allDone || exDone ? 'checked' : ''}" id="excheck-${ex.id}" title="Mark exercise done">
          ${allDone || exDone ? '✓' : ''}
        </div>
      </div>
    </div>
    <div class="sets-tracker" id="sets-${ex.id}">
      <div class="sets-header">
        <div class="sets-title">Sets Tracker</div>
        <div class="sets-progress-text" id="setprogtext-${ex.id}">${doneSets} / ${ex.sets.length} sets done</div>
      </div>
      <div class="sets-list" id="setlist-${ex.id}">
        ${ex.sets.map((set, i) => `
          <div class="set-row ${setData[i] ? 'set-done' : ''}" id="setrow-${ex.id}-${i}">
            <div class="set-num">Set ${i + 1}</div>
            <div class="set-info">
              <div class="set-reps">${set.reps}</div>
              <div class="set-weight">${set.weight}</div>
            </div>
            <div class="set-check ${setData[i] ? 'checked' : ''}" id="setcheck-${ex.id}-${i}">${setData[i] ? '✓' : ''}</div>
          </div>
        `).join('')}
      </div>
      <div class="sets-progress-bar">
        <div class="sets-progress-fill" id="setprogfill-${ex.id}"
          style="width:${ex.sets.length ? (doneSets / ex.sets.length * 100) : 0}%"></div>
      </div>
    </div>
  `;

  container.appendChild(card);

  // Toggle sets tracker on header click
  const header = document.getElementById(`header-${ex.id}`);
  const tracker = document.getElementById(`sets-${ex.id}`);
  header.addEventListener('click', (e) => {
    if (e.target.closest('.btn-video')) return;
    if (e.target.closest('.exercise-check')) return;
    if (e.target.closest('#thumb-' + ex.id)) return;
    tracker.classList.toggle('open');
  });

  // Video thumb click
  document.getElementById(`thumb-${ex.id}`).addEventListener('click', () => openVideoModal(ex));

  // Video button click
  document.getElementById(`vid-${ex.id}`).addEventListener('click', (e) => {
    e.stopPropagation();
    openVideoModal(ex);
  });

  // Each set check
  ex.sets.forEach((_, i) => {
    document.getElementById(`setcheck-${ex.id}-${i}`).addEventListener('click', (e) => {
      e.stopPropagation();
      toggleSet(ex, i, dateStr);
    });
  });

  // Exercise-level check
  document.getElementById(`excheck-${ex.id}`).addEventListener('click', (e) => {
    e.stopPropagation();
    toggleExerciseDone(ex, dateStr);
  });
}

function toggleSet(ex, idx, dateStr) {
  const stateKey = `${dateStr}_${ex.id}`;
  if (!state.setProgress[stateKey]) state.setProgress[stateKey] = {};
  state.setProgress[stateKey][idx] = !state.setProgress[stateKey][idx];
  saveState(state);

  const setData  = state.setProgress[stateKey];
  const doneSets = ex.sets.filter((_, i) => setData[i]).length;

  // Update UI
  const row   = document.getElementById(`setrow-${ex.id}-${idx}`);
  const check = document.getElementById(`setcheck-${ex.id}-${idx}`);
  const isDone = setData[idx];

  row.classList.toggle('set-done', isDone);
  check.classList.toggle('checked', isDone);
  check.textContent = isDone ? '✓' : '';

  document.getElementById(`setprogtext-${ex.id}`).textContent = `${doneSets} / ${ex.sets.length} sets done`;
  document.getElementById(`setprogfill-${ex.id}`).style.width = `${(doneSets / ex.sets.length) * 100}%`;

  const allDone = doneSets === ex.sets.length;
  if (allDone) {
    document.getElementById(`card-${ex.id}`).classList.add('completed-ex');
    const exCheck = document.getElementById(`excheck-${ex.id}`);
    exCheck.classList.add('checked');
    exCheck.textContent = '✓';
    showToast(`🎉 All sets for ${ex.name} complete!`);
  } else {
    document.getElementById(`card-${ex.id}`).classList.remove('completed-ex');
    const exCheck = document.getElementById(`excheck-${ex.id}`);
    exCheck.classList.remove('checked');
    exCheck.textContent = '';
  }

  // Update total sets stat if dashboard is active
  if (currentPage === 'dashboard') renderDashboard();
}

function toggleExerciseDone(ex, dateStr) {
  const stateKey = `${dateStr}_${ex.id}`;
  if (!state.exerciseProgress) state.exerciseProgress = {};
  state.exerciseProgress[stateKey] = !state.exerciseProgress[stateKey];
  const isDone = state.exerciseProgress[stateKey];

  // If marking done, also mark all sets
  if (isDone) {
    if (!state.setProgress[stateKey]) state.setProgress[stateKey] = {};
    ex.sets.forEach((_, i) => { state.setProgress[stateKey][i] = true; });
  }

  saveState(state);
  renderTodayWorkout(); // re-render cleanly
  showToast(isDone ? `✅ ${ex.name} marked as done!` : `↩️ ${ex.name} unmarked`);
}

// =============================================
//   COMPLETE WORKOUT
// =============================================
document.getElementById('completeWorkoutBtn').addEventListener('click', () => {
  const todayStr = today.toISOString().split('T')[0];
  const completed = state.completedWorkouts || [];
  const existing  = completed.findIndex(c => c.date === todayStr);

  if (existing !== -1) {
    completed.splice(existing, 1);
    showToast('↩️ Workout unmarked as complete');
  } else {
    completed.push({ date: todayStr, day: todayName, name: todayPlan.name, time: new Date().toLocaleTimeString() });
    showToast('🏆 Amazing! Workout marked as complete!', 'success');
    // Confetti-style animation
    launchCelebration();
  }
  state.completedWorkouts = completed;
  saveState(state);
  renderTodayWorkout();
});

// =============================================
//   SCHEDULE
// =============================================
function renderSchedule() {
  const grid = document.getElementById('scheduleGrid');
  const completed = state.completedWorkouts || [];
  const completedDays = new Set(completed.map(c => c.day));
  grid.innerHTML = '';

  WORKOUT_PLAN.forEach(plan => {
    const isToday = plan.day === todayName;
    const isDone  = completedDays.has(plan.day);

    const card = document.createElement('div');
    card.className = 'schedule-card' +
      (isToday ? ' today-card' : '') +
      (isDone  ? ' done-card'  : '') +
      (plan.isRest ? ' rest-card' : '');

    card.innerHTML = `
      <div class="sc-day">${plan.day}</div>
      <div class="sc-name">${plan.emoji} ${plan.name}</div>
      <div class="sc-tags">
        ${plan.tags.map(t => `<span class="sc-tag">${t}</span>`).join('')}
        ${!plan.isRest ? `<span class="sc-tag">⏱ ${plan.duration} min</span>` : ''}
      </div>
      ${plan.exercises.length ? `
        <ul class="sc-exercises">
          ${plan.exercises.slice(0, 4).map(e => `<li>${e.name}</li>`).join('')}
          ${plan.exercises.length > 4 ? `<li style="color:var(--text3)">+${plan.exercises.length - 4} more</li>` : ''}
        </ul>
      ` : '<p style="font-size:0.82rem;color:var(--text3);margin-top:8px;">Rest and let your muscles recover 🌿</p>'}
      <div class="sc-status">
        ${isDone ? '<span class="done-label">✅ Completed</span>' :
          isToday ? '<span class="today-label">🔥 Today</span>' : ''}
      </div>
    `;

    if (isToday) {
      card.addEventListener('click', () => navigateTo('today'));
      card.style.cursor = 'pointer';
    }

    grid.appendChild(card);
  });
}

// =============================================
//   PROGRESS / HISTORY
// =============================================
function renderHistory() {
  const completed = state.completedWorkouts || [];
  const totalSets = Object.values(state.setProgress || {})
    .reduce((acc, sets) => acc + Object.values(sets).filter(Boolean).length, 0);

  // This week completed
  const startOfWeek = new Date(today);
  startOfWeek.setDate(today.getDate() - today.getDay());
  const thisWeekCompleted = completed.filter(c => {
    const d = new Date(c.date);
    return d >= startOfWeek;
  });

  const workoutDays = WORKOUT_PLAN.filter(p => !p.isRest).length;
  const pct = Math.round((thisWeekCompleted.length / workoutDays) * 100);

  // Ring
  const circumference = 2 * Math.PI * 68;
  const offset = circumference - (circumference * pct / 100);
  document.getElementById('weekRingFill').style.strokeDashoffset = offset;
  document.getElementById('ringPercent').textContent = pct + '%';

  // Stats
  document.getElementById('histWorkouts').textContent = `${thisWeekCompleted.length} / ${workoutDays}`;
  document.getElementById('histSets').textContent     = totalSets;
  document.getElementById('histDays').textContent     = new Set(completed.map(c => c.date)).size;
  document.getElementById('histStreak').textContent   = computeStreak() + ' days 🔥';

  // Log
  const log = document.getElementById('workoutLog');
  if (!completed.length) {
    log.innerHTML = '<div class="empty-log">No workouts logged yet. Start training! 🏋️</div>';
    return;
  }

  const sorted = [...completed].reverse();
  log.innerHTML = sorted.map(entry => {
    const plan = WORKOUT_PLAN.find(p => p.day === entry.day) || {};
    const d = new Date(entry.date);
    const dateLabel = d.toLocaleDateString('en-IN', { weekday:'long', month:'short', day:'numeric' });
    return `
      <div class="log-entry">
        <div class="log-icon">${plan.emoji || '🏋️'}</div>
        <div class="log-info">
          <div class="log-name">${entry.name}</div>
          <div class="log-meta">${plan.exercises ? plan.exercises.length + ' exercises' : 'Rest day'} · ${plan.duration || 0} min</div>
        </div>
        <div class="log-date">${dateLabel}</div>
      </div>
    `;
  }).join('');
}

// =============================================
//   VIDEO MODAL
// =============================================
function openVideoModal(ex) {
  document.getElementById('modalTitle').textContent  = ex.name;
  document.getElementById('modalMuscle').textContent = '🎯 ' + ex.muscle;
  document.getElementById('modalDesc').textContent   = ex.desc;
  document.getElementById('videoFrame').src =
    `https://www.youtube.com/embed/${ex.videoId}?autoplay=1&rel=0&modestbranding=1`;
  document.getElementById('videoModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeVideoModal() {
  document.getElementById('videoModal').classList.remove('open');
  document.getElementById('videoFrame').src = '';
  document.body.style.overflow = '';
}

document.getElementById('modalClose').addEventListener('click', closeVideoModal);
document.getElementById('videoModal').addEventListener('click', function(e) {
  if (e.target === this) closeVideoModal();
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeVideoModal(); });

// =============================================
//   TOAST
// =============================================
let toastTimer = null;
function showToast(msg, type = 'info') {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.style.borderColor = type === 'success' ? 'rgba(16,185,129,0.4)' : 'rgba(255,255,255,0.1)';
  toast.classList.add('show');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 3000);
}

// =============================================
//   CELEBRATION
// =============================================
function launchCelebration() {
  const emojis = ['🎉','🏆','💪','🔥','⚡','✨','🎊'];
  for (let i = 0; i < 12; i++) {
    const el = document.createElement('div');
    el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    el.style.cssText = `
      position:fixed;
      left:${Math.random() * 100}vw;
      top:-40px;
      font-size:${1.5 + Math.random() * 1.5}rem;
      z-index:9998;
      pointer-events:none;
      animation: fall ${1.5 + Math.random() * 2}s ease-in forwards;
    `;
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 4000);
  }
}

// Inject celebration keyframes
const style = document.createElement('style');
style.textContent = `
  @keyframes fall {
    from { transform: translateY(0) rotate(0deg); opacity:1; }
    to   { transform: translateY(110vh) rotate(720deg); opacity:0; }
  }
  /* Ring gradient */
`;
document.head.appendChild(style);

// SVG gradient for ring
document.querySelector('.progress-ring').innerHTML += `
  <defs>
    <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%"   stop-color="#ff6b35"/>
      <stop offset="100%" stop-color="#7c3aed"/>
    </linearGradient>
  </defs>
`;

// =============================================
//   INIT
// =============================================
renderDashboard();
