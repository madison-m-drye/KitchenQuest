import { useState, useEffect } from 'react'
import { recipes } from './data/recipes'
import { skillCategories, levelColors } from './data/skills'

const TABS = [
  { id: 'appetizers', label: 'Appetizers', icon: '🥗' },
  { id: 'soups', label: 'Soups & Salads', icon: '🥣' },
  { id: 'main', label: 'Main Course', icon: '🍽️' },
  { id: 'sides', label: 'Side Dishes', icon: '🥦' },
  { id: 'breads', label: 'Breads & Baked Goods', icon: '🍞' },
  { id: 'cakes', label: 'Cakes & Cupcakes', icon: '🎂' },
  { id: 'cookies', label: 'Cookies & Brownies', icon: '🍪' },
  { id: 'desserts', label: 'Desserts', icon: '🍮' },
  { id: 'drinks', label: 'Drinks & Cocktails', icon: '🍹' },
  { id: 'breakfast', label: 'Breakfast & Brunch', icon: '🍳' },
  { id: 'snacks', label: 'Snacks', icon: '🍿' },
  { id: 'skills', label: 'Skills in the Kitchen', icon: '🔪' },
]

const LEVELS = [
  { name: 'Beginner', min: 0, color: 'text-gray-500' },
  { name: 'Novice', min: 100, color: 'text-green-600' },
  { name: 'Home Cook', min: 250, color: 'text-blue-400' },
  { name: 'Intermediate', min: 500, color: 'text-blue-600' },
  { name: 'Advanced', min: 900, color: 'text-indigo-600' },
  { name: 'Expert', min: 1400, color: 'text-purple-600' },
  { name: 'Master', min: 2000, color: 'text-yellow-500' },
]

const DIFFICULTY_COLORS = {
  Beginner: 'bg-green-100 text-green-700',
  Intermediate: 'bg-blue-100 text-blue-700',
  Advanced: 'bg-orange-100 text-orange-700',
  Master: 'bg-yellow-100 text-yellow-700',
}

function getLevel(xp) {
  let current = LEVELS[0]
  for (const level of LEVELS) {
    if (xp >= level.min) current = level
  }
  return current
}

function getNextLevel(xp) {
  for (const level of LEVELS) {
    if (xp < level.min) return level
  }
  return null
}

function getProgress(xp) {
  const current = getLevel(xp)
  const next = getNextLevel(xp)
  if (!next) return 100
  const range = next.min - current.min
  const progress = xp - current.min
  return Math.round((progress / range) * 100)
}

const ChefHatIcon = ({ size = 36 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
    <rect x="26" y="54" width="48" height="24" rx="4" fill="#1d4ed8"/>
    <rect x="26" y="54" width="48" height="8" rx="3" fill="#3b82f6"/>
    <circle cx="34" cy="44" r="14" fill="white"/>
    <circle cx="50" cy="38" r="17" fill="white"/>
    <circle cx="66" cy="44" r="14" fill="white"/>
    <rect x="26" y="54" width="48" height="24" rx="4" fill="none" stroke="#1e40af" strokeWidth="1.5"/>
    <line x1="12" y1="20" x2="12" y2="50" stroke="#1d4ed8" strokeWidth="3" strokeLinecap="round"/>
    <line x1="8" y1="20" x2="8" y2="32" stroke="#1d4ed8" strokeWidth="2.5" strokeLinecap="round"/>
    <line x1="12" y1="20" x2="12" y2="32" stroke="#1d4ed8" strokeWidth="2.5" strokeLinecap="round"/>
    <line x1="16" y1="20" x2="16" y2="32" stroke="#1d4ed8" strokeWidth="2.5" strokeLinecap="round"/>
    <ellipse cx="88" cy="24" rx="5" ry="7" fill="#3b82f6"/>
    <line x1="88" y1="31" x2="88" y2="55" stroke="#3b82f6" strokeWidth="3" strokeLinecap="round"/>
  </svg>
)

// ─── Welcome Screen (first time) ─────────────────────────
function WelcomeScreen({ onSave }) {
  const [name, setName] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    const trimmed = name.trim()
    if (!trimmed) return
    onSave(trimmed)
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-600 to-blue-800 flex flex-col items-center justify-center px-6">
      <div className="w-full max-w-sm">
        <div className="flex flex-col items-center mb-8">
          <div className="bg-white rounded-3xl p-4 shadow-xl mb-4">
            <ChefHatIcon size={64} />
          </div>
          <h1 className="text-4xl font-bold text-white">Kitchen Quest</h1>
          <p className="text-blue-200 mt-2 text-center">Your personal cooking adventure</p>
        </div>
        <div className="bg-white rounded-3xl shadow-2xl px-6 py-8">
          <h2 className="text-2xl font-bold text-gray-800 text-center mb-1">Welcome, Chef!</h2>
          <p className="text-gray-400 text-center text-sm mb-6">What should we call you?</p>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <input
              type="text"
              placeholder="Enter your name..."
              value={name}
              onChange={e => setName(e.target.value)}
              maxLength={24}
              autoFocus
              className="w-full border-2 border-gray-200 rounded-2xl px-4 py-3 text-lg text-gray-800 focus:outline-none focus:border-blue-500 transition-colors"
            />
            <button
              type="submit"
              disabled={!name.trim()}
              className="w-full bg-blue-600 text-white font-bold text-lg py-3 rounded-2xl disabled:opacity-40 disabled:cursor-not-allowed hover:bg-blue-700 active:scale-95 transition-all"
            >
              Let's Cook! 🍳
            </button>
          </form>
        </div>
        <p className="text-blue-300 text-xs text-center mt-6">
          Cook recipes · Earn XP · Level up to Master Chef
        </p>
      </div>
    </div>
  )
}

// ─── Welcome Back Screen ──────────────────────────────────
function WelcomeBackScreen({ userName, xp, onEnter }) {
  const level = getLevel(xp)

  return (
    <div
      className="min-h-screen bg-gradient-to-b from-blue-600 to-blue-800 flex flex-col items-center justify-center px-6 cursor-pointer"
      onClick={onEnter}
    >
      <div className="flex flex-col items-center text-center w-full max-w-xs">
        <div className="bg-white rounded-3xl p-5 shadow-2xl mb-6 animate-bounce">
          <ChefHatIcon size={72} />
        </div>
        <h1 className="text-4xl font-bold text-white mb-6">Kitchen Quest</h1>

        <div className="bg-white rounded-3xl shadow-xl px-6 py-6 w-full mb-4">
          <p className="text-gray-400 text-base">Welcome back,</p>
          <p className="text-blue-700 text-4xl font-bold mt-1">Chef {userName}!</p>
          <p className="text-3xl mt-2">👋</p>
          <div className="mt-4 pt-4 border-t border-gray-100">
            <span className={`text-sm font-semibold ${level.color}`}>{level.name} · {xp} XP</span>
          </div>
        </div>

        <button className="w-full bg-white text-blue-700 font-bold text-lg py-3 rounded-2xl shadow-lg active:scale-95 transition-all mt-2">
          Let's Cook! 🍳
        </button>
        <p className="text-blue-200 text-xs mt-4">Tap anywhere to continue</p>
      </div>
    </div>
  )
}

// ─── Header ───────────────────────────────────────────────
function Header({ xp, userName, onEditName }) {
  const level = getLevel(xp)
  const next = getNextLevel(xp)
  const progress = getProgress(xp)

  return (
    <header className="bg-white shadow-md px-4 py-3 sticky top-0 z-10">
      <div className="flex items-center justify-between max-w-2xl mx-auto">
        <div className="flex items-center gap-2">
          <ChefHatIcon size={36} />
          <div>
            <h1 className="text-lg font-bold text-blue-700 leading-tight">Kitchen Quest</h1>
            <button
              onClick={onEditName}
              className="text-xs text-gray-400 hover:text-blue-500 transition-colors text-left leading-tight"
            >
              Chef {userName} ✏️
            </button>
          </div>
        </div>
        <div className="flex flex-col items-end">
          <div className={`text-sm font-semibold ${level.color}`}>
            {level.name} · {xp} XP
          </div>
          <div className="w-32 h-2 bg-gray-200 rounded-full mt-1">
            <div
              className="h-2 bg-blue-500 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
          {next && (
            <div className="text-xs text-gray-400 mt-0.5">{next.min - xp} XP to {next.name}</div>
          )}
        </div>
      </div>
    </header>
  )
}

// ─── Tab Bar ──────────────────────────────────────────────
function TabBar({ activeTab, setActiveTab }) {
  return (
    <nav className="bg-white border-b border-gray-200 overflow-x-auto">
      <div className="flex min-w-max px-2">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex flex-col items-center px-4 py-2 text-xs font-medium whitespace-nowrap border-b-2 transition-colors ${
              activeTab === tab.id
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-blue-400'
            }`}
          >
            <span className="text-lg">{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </div>
    </nav>
  )
}

// ─── Recipe Card ──────────────────────────────────────────
function RecipeCard({ recipe, cooked, onCook }) {
  const [expanded, setExpanded] = useState(false)

  return (
    <div className={`bg-white rounded-2xl shadow-sm border transition-all ${cooked ? 'border-blue-300' : 'border-gray-200'}`}>
      <div
        className="flex items-center gap-3 p-4 cursor-pointer"
        onClick={() => setExpanded(!expanded)}
      >
        <span className="text-3xl">{recipe.icon}</span>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="font-semibold text-gray-800">{recipe.name}</h3>
            {cooked && <span className="text-xs bg-blue-100 text-blue-600 px-2 py-0.5 rounded-full">✓ Cooked</span>}
          </div>
          <p className="text-sm text-gray-500 truncate">{recipe.description}</p>
          <div className="flex items-center gap-2 mt-1 flex-wrap">
            <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${DIFFICULTY_COLORS[recipe.difficulty]}`}>
              {recipe.difficulty}
            </span>
            <span className="text-xs text-gray-400">⏱ {recipe.time}</span>
            <span className="text-xs text-yellow-600 font-medium">+{recipe.xp} XP</span>
          </div>
        </div>
        <span className="text-gray-400 text-sm">{expanded ? '▲' : '▼'}</span>
      </div>

      {expanded && (
        <div className="px-4 pb-4 border-t border-gray-100">
          <div className="mt-3">
            <h4 className="text-sm font-semibold text-gray-700 mb-1">Ingredients</h4>
            <ul className="flex flex-wrap gap-2">
              {recipe.ingredients.map((ing, i) => (
                <li key={i} className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded-full">{ing}</li>
              ))}
            </ul>
          </div>
          <div className="mt-3">
            <h4 className="text-sm font-semibold text-gray-700 mb-1">Steps</h4>
            <ol className="space-y-1">
              {recipe.steps.map((step, i) => (
                <li key={i} className="text-sm text-gray-600 flex gap-2">
                  <span className="text-blue-500 font-bold shrink-0">{i + 1}.</span>
                  {step}
                </li>
              ))}
            </ol>
          </div>
          {!cooked ? (
            <button
              onClick={() => onCook(recipe)}
              className="mt-4 w-full bg-blue-600 text-white text-sm font-semibold py-2 rounded-xl hover:bg-blue-700 active:scale-95 transition-all"
            >
              Mark as Cooked · +{recipe.xp} XP
            </button>
          ) : (
            <div className="mt-4 text-center text-sm text-blue-500 font-medium">
              ✅ You've cooked this recipe!
            </div>
          )}
        </div>
      )}
    </div>
  )
}

// ─── Recipe Tab ───────────────────────────────────────────
function RecipeTab({ tabId, cookedRecipes, onCook }) {
  const tabRecipes = recipes[tabId] || []
  const tab = TABS.find(t => t.id === tabId)

  return (
    <div>
      <div className="flex items-center gap-2 mb-4">
        <span className="text-2xl">{tab.icon}</span>
        <h2 className="text-xl font-bold text-blue-700">{tab.label}</h2>
        <span className="ml-auto text-sm text-gray-400">
          {tabRecipes.filter(r => cookedRecipes.has(r.id)).length}/{tabRecipes.length} cooked
        </span>
      </div>
      <div className="space-y-3">
        {tabRecipes.map(recipe => (
          <RecipeCard
            key={recipe.id}
            recipe={recipe}
            cooked={cookedRecipes.has(recipe.id)}
            onCook={onCook}
          />
        ))}
      </div>
    </div>
  )
}

// ─── Skill Card ───────────────────────────────────────────
function SkillCard({ skill, practiced, onPractice }) {
  return (
    <div className={`bg-white rounded-2xl shadow-sm border p-4 transition-all ${practiced ? 'border-blue-300' : 'border-gray-200'}`}>
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="font-semibold text-gray-800">{skill.name}</h3>
            {practiced && <span className="text-xs bg-blue-100 text-blue-600 px-2 py-0.5 rounded-full">✓ Practiced</span>}
          </div>
          <p className="text-sm text-gray-500 mt-1">{skill.description}</p>
          <div className="flex items-center gap-2 mt-2">
            <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${levelColors[skill.level]}`}>
              {skill.level}
            </span>
            <span className="text-xs text-yellow-600 font-medium">+{skill.xp} XP</span>
          </div>
        </div>
      </div>
      {!practiced ? (
        <button
          onClick={() => onPractice(skill)}
          className="mt-3 w-full bg-blue-600 text-white text-sm font-semibold py-2 rounded-xl hover:bg-blue-700 active:scale-95 transition-all"
        >
          Mark as Practiced · +{skill.xp} XP
        </button>
      ) : (
        <div className="mt-3 text-center text-sm text-blue-500 font-medium">
          ✅ Skill practiced!
        </div>
      )}
    </div>
  )
}

// ─── Skills Tab ───────────────────────────────────────────
function SkillsTab({ practicedSkills, onPractice }) {
  return (
    <div>
      <div className="flex items-center gap-2 mb-4">
        <span className="text-2xl">🔪</span>
        <h2 className="text-xl font-bold text-blue-700">Skills in the Kitchen</h2>
      </div>
      <div className="space-y-6">
        {skillCategories.map(category => {
          const doneCount = category.skills.filter(s => practicedSkills.has(s.id)).length
          return (
            <div key={category.id}>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xl">{category.icon}</span>
                <h3 className="font-bold text-gray-700">{category.name}</h3>
                <span className="ml-auto text-sm text-gray-400">{doneCount}/{category.skills.length}</span>
              </div>
              <p className="text-sm text-gray-500 mb-3">{category.description}</p>
              <div className="space-y-2">
                {category.skills.map(skill => (
                  <SkillCard
                    key={skill.id}
                    skill={skill}
                    practiced={practicedSkills.has(skill.id)}
                    onPractice={onPractice}
                  />
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

// ─── XP Toast ─────────────────────────────────────────────
function XPToast({ message, visible }) {
  return (
    <div className={`fixed bottom-6 left-1/2 -translate-x-1/2 bg-blue-600 text-white px-5 py-3 rounded-2xl shadow-lg font-semibold text-sm transition-all duration-500 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}`}>
      {message}
    </div>
  )
}

// ─── App ──────────────────────────────────────────────────
function App() {
  const [activeTab, setActiveTab] = useState('appetizers')
  const [xp, setXp] = useState(() => parseInt(localStorage.getItem('kq_xp') || '0'))
  const [cookedRecipes, setCookedRecipes] = useState(() => new Set(JSON.parse(localStorage.getItem('kq_cooked') || '[]')))
  const [practicedSkills, setPracticedSkills] = useState(() => new Set(JSON.parse(localStorage.getItem('kq_skills') || '[]')))
  const [toast, setToast] = useState({ visible: false, message: '' })
  const [userName, setUserName] = useState(() => localStorage.getItem('kq_name') || '')
  const [editingName, setEditingName] = useState(false)
  const [showWelcomeBack, setShowWelcomeBack] = useState(true)

  useEffect(() => { localStorage.setItem('kq_xp', xp) }, [xp])
  useEffect(() => { localStorage.setItem('kq_cooked', JSON.stringify([...cookedRecipes])) }, [cookedRecipes])
  useEffect(() => { localStorage.setItem('kq_skills', JSON.stringify([...practicedSkills])) }, [practicedSkills])

  function saveName(name) {
    localStorage.setItem('kq_name', name)
    setUserName(name)
    setEditingName(false)
  }

  function showToast(message) {
    setToast({ visible: true, message })
    setTimeout(() => setToast({ visible: false, message: '' }), 2500)
  }

  function handleCook(recipe) {
    if (cookedRecipes.has(recipe.id)) return
    setCookedRecipes(prev => new Set([...prev, recipe.id]))
    setXp(prev => prev + recipe.xp)
    showToast(`🍳 ${recipe.name} cooked! +${recipe.xp} XP`)
  }

  function handlePractice(skill) {
    if (practicedSkills.has(skill.id)) return
    setPracticedSkills(prev => new Set([...prev, skill.id]))
    setXp(prev => prev + skill.xp)
    showToast(`🔪 ${skill.name} practiced! +${skill.xp} XP`)
  }

  // First visit or editing name — show the name entry screen
  if (!userName || editingName) {
    return <WelcomeScreen onSave={saveName} />
  }

  // Every time the app loads — show welcome back splash
  if (showWelcomeBack) {
    return <WelcomeBackScreen userName={userName} xp={xp} onEnter={() => setShowWelcomeBack(false)} />
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header xp={xp} userName={userName} onEditName={() => setEditingName(true)} />
      <TabBar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="max-w-2xl mx-auto py-4 px-4 pb-24">
        {activeTab === 'skills' ? (
          <SkillsTab practicedSkills={practicedSkills} onPractice={handlePractice} />
        ) : (
          <RecipeTab
            tabId={activeTab}
            cookedRecipes={cookedRecipes}
            onCook={handleCook}
          />
        )}
      </main>
      <XPToast message={toast.message} visible={toast.visible} />
    </div>
  )
}

export default App
