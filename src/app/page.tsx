"use client"

import { useState, useEffect } from "react"
import { User, Activity, Target, Dumbbell, Apple, Calendar, TrendingUp, Clock, Flame, ChevronDown, ChevronUp, Home, Building2 } from "lucide-react"

type UserData = {
  name: string
  age: string
  weight: string
  height: string
  gender: "male" | "female"
  goal: "lose" | "maintain" | "gain"
  activityLevel: "sedentary" | "light" | "moderate" | "active" | "veryActive"
}

type DayMeal = {
  name: string
  time: string
  foods: string[]
  recipe?: string
}

type WeeklyDietPlan = {
  calories: number
  protein: number
  carbs: number
  fats: number
  days: {
    day: string
    meals: DayMeal[]
  }[]
}

type WorkoutPlan = {
  name: string
  description: string
  exercises: {
    name: string
    sets: string
    reps: string
    rest: string
  }[]
}[]

export default function FitAI() {
  const [step, setStep] = useState<"form" | "results">("form")
  const [userData, setUserData] = useState<UserData>({
    name: "",
    age: "",
    weight: "",
    height: "",
    gender: "male",
    goal: "maintain",
    activityLevel: "moderate"
  })
  const [dietPlan, setDietPlan] = useState<WeeklyDietPlan | null>(null)
  const [workoutPlan, setWorkoutPlan] = useState<WorkoutPlan | null>(null)
  const [homeWorkoutPlan, setHomeWorkoutPlan] = useState<WorkoutPlan | null>(null)
  const [expandedDay, setExpandedDay] = useState<number>(0)
  const [expandedMeal, setExpandedMeal] = useState<string | null>(null)
  const [currentWeek, setCurrentWeek] = useState<number>(1)
  const [workoutLocation, setWorkoutLocation] = useState<"gym" | "home">("gym")

  // Carregar dados salvos
  useEffect(() => {
    const saved = localStorage.getItem("fitai-data")
    if (saved) {
      const data = JSON.parse(saved)
      setUserData(data.userData)
      setDietPlan(data.dietPlan)
      setWorkoutPlan(data.workoutPlan)
      setHomeWorkoutPlan(data.homeWorkoutPlan)
      setCurrentWeek(data.currentWeek || 1)
      if (data.dietPlan && data.workoutPlan) {
        setStep("results")
      }
    }
  }, [])

  // Calcular TMB (Taxa Metabólica Basal) usando fórmula de Harris-Benedict
  const calculateTMB = () => {
    const weight = parseFloat(userData.weight)
    const height = parseFloat(userData.height)
    const age = parseFloat(userData.age)

    if (userData.gender === "male") {
      return 88.362 + (13.397 * weight) + (4.799 * height) - (5.677 * age)
    } else {
      return 447.593 + (9.247 * weight) + (3.098 * height) - (4.330 * age)
    }
  }

  // Calcular calorias totais baseado no nível de atividade
  const calculateTotalCalories = (tmb: number) => {
    const multipliers = {
      sedentary: 1.2,
      light: 1.375,
      moderate: 1.55,
      active: 1.725,
      veryActive: 1.9
    }
    return tmb * multipliers[userData.activityLevel]
  }

  // Ajustar calorias baseado no objetivo
  const adjustCaloriesForGoal = (calories: number) => {
    if (userData.goal === "lose") return calories - 500
    if (userData.goal === "gain") return calories + 500
    return calories
  }

  // Gerar plano de dieta semanal com receitas (variando por semana)
  const generateWeeklyDietPlan = (weekNumber: number): WeeklyDietPlan => {
    const tmb = calculateTMB()
    const totalCalories = calculateTotalCalories(tmb)
    const adjustedCalories = adjustCaloriesForGoal(totalCalories)

    // Distribuição de macros (40% carbs, 30% protein, 30% fats)
    const protein = Math.round((adjustedCalories * 0.3) / 4)
    const carbs = Math.round((adjustedCalories * 0.4) / 4)
    const fats = Math.round((adjustedCalories * 0.3) / 9)

    const weekDays = ["Segunda-feira", "Terça-feira", "Quarta-feira", "Quinta-feira", "Sexta-feira", "Sábado", "Domingo"]

    // Receitas para Semana 1
    const recipesWeek1 = {
      cafeDaManha: [
        {
          name: "Omelete Proteica com Aveia",
          foods: ["3 ovos inteiros", "2 claras", "2 colheres de aveia", "1 banana", "Café com leite desnatado"],
          recipe: "**Modo de Preparo:**\n1. Bata os ovos e claras em uma tigela\n2. Adicione a aveia e misture bem\n3. Aqueça uma frigideira antiaderente\n4. Despeje a mistura e cozinhe em fogo médio por 3-4 minutos de cada lado\n5. Sirva com a banana fatiada\n6. Acompanhe com café com leite desnatado"
        },
        {
          name: "Panqueca de Banana Fit",
          foods: ["2 ovos", "1 banana amassada", "3 colheres de aveia", "Mel (opcional)", "Café preto"],
          recipe: "**Modo de Preparo:**\n1. Amasse a banana em uma tigela\n2. Adicione os ovos e misture bem\n3. Acrescente a aveia e mexa até formar uma massa homogênea\n4. Aqueça uma frigideira antiaderente\n5. Despeje pequenas porções da massa\n6. Cozinhe por 2-3 minutos de cada lado até dourar\n7. Sirva com um fio de mel (opcional)"
        },
        {
          name: "Tapioca Recheada Fitness",
          foods: ["4 colheres de tapioca", "2 ovos mexidos", "Queijo cottage", "Tomate", "Suco verde"],
          recipe: "**Modo de Preparo:**\n1. Hidrate a tapioca em uma frigideira quente\n2. Prepare os ovos mexidos separadamente\n3. Recheie a tapioca com ovos, cottage e tomate picado\n4. Dobre ao meio e sirva quente\n5. Acompanhe com suco verde (couve, limão, gengibre)"
        }
      ],
      lancheManha: [
        {
          name: "Mix Proteico com Frutas",
          foods: ["1 iogurte grego natural (170g)", "30g de granola sem açúcar", "1 maçã picada", "Canela a gosto"],
          recipe: "**Modo de Preparo:**\n1. Coloque o iogurte grego em uma tigela\n2. Adicione a granola por cima\n3. Pique a maçã em cubos pequenos\n4. Misture tudo e polvilhe canela"
        },
        {
          name: "Vitamina Energética",
          foods: ["200ml de leite desnatado", "1 banana", "1 colher de pasta de amendoim", "Aveia"],
          recipe: "**Modo de Preparo:**\n1. Coloque todos os ingredientes no liquidificador\n2. Bata por 1-2 minutos até ficar cremoso\n3. Sirva gelado"
        }
      ],
      almoco: [
        {
          name: "Frango Grelhado com Arroz Integral",
          foods: ["180g de peito de frango", "1 xícara de arroz integral cozido", "Brócolis no vapor", "Salada verde", "1 colher de azeite"],
          recipe: "**Modo de Preparo:**\n1. Tempere o frango com sal, alho e limão\n2. Grelhe o frango em fogo médio por 6-8 minutos de cada lado\n3. Cozinhe o arroz integral (proporção 1:2,5 de água)\n4. Cozinhe o brócolis no vapor por 5 minutos\n5. Monte o prato com salada verde à vontade\n6. Regue com azeite extra virgem"
        },
        {
          name: "Salmão Assado com Batata Doce",
          foods: ["150g de salmão", "1 batata doce média", "Aspargos grelhados", "Salada de rúcula", "Limão"],
          recipe: "**Modo de Preparo:**\n1. Tempere o salmão com sal, pimenta e limão\n2. Asse em forno pré-aquecido a 180°C por 15-20 minutos\n3. Cozinhe a batata doce com casca por 25-30 minutos\n4. Grelhe os aspargos com um fio de azeite\n5. Monte o prato com rúcula fresca"
        },
        {
          name: "Carne Magra com Quinoa",
          foods: ["150g de patinho grelhado", "1 xícara de quinoa cozida", "Legumes refogados", "Salada mista"],
          recipe: "**Modo de Preparo:**\n1. Tempere a carne com sal e alho\n2. Grelhe em fogo alto por 3-4 minutos de cada lado\n3. Cozinhe a quinoa (proporção 1:2 de água) por 15 minutos\n4. Refogue cenoura, abobrinha e pimentão com pouco óleo\n5. Sirva com salada mista variada"
        }
      ],
      lancheTarde: [
        {
          name: "Shake Proteico Completo",
          foods: ["1 scoop de whey protein", "200ml de leite desnatado", "1 punhado de castanhas (30g)", "1 laranja"],
          recipe: "**Modo de Preparo:**\n1. Bata o whey com leite no liquidificador\n2. Adicione gelo se preferir gelado\n3. Sirva acompanhado das castanhas e laranja"
        },
        {
          name: "Pasta de Amendoim com Frutas",
          foods: ["2 colheres de pasta de amendoim integral", "1 banana", "Aveia", "Mel"],
          recipe: "**Modo de Preparo:**\n1. Corte a banana em rodelas\n2. Espalhe a pasta de amendoim por cima\n3. Polvilhe aveia e um fio de mel"
        }
      ],
      jantar: [
        {
          name: "Peixe Assado com Legumes",
          foods: ["180g de tilápia", "Batata doce pequena", "Brócolis e couve-flor", "Salada verde", "Ervas finas"],
          recipe: "**Modo de Preparo:**\n1. Tempere o peixe com sal, limão e ervas\n2. Asse em papel alumínio a 180°C por 20 minutos\n3. Cozinhe a batata doce no vapor\n4. Cozinhe brócolis e couve-flor no vapor por 5-7 minutos\n5. Sirva com salada verde fresca"
        },
        {
          name: "Frango ao Molho de Tomate Natural",
          foods: ["150g de frango em cubos", "Molho de tomate caseiro", "Abobrinha grelhada", "Berinjela", "Salada"],
          recipe: "**Modo de Preparo:**\n1. Refogue o frango com alho e cebola\n2. Adicione tomates picados, manjericão e temperos\n3. Cozinhe por 15-20 minutos em fogo baixo\n4. Grelhe abobrinha e berinjela em fatias\n5. Sirva com salada variada"
        },
        {
          name: "Omelete de Claras com Vegetais",
          foods: ["5 claras de ovo", "2 gemas", "Espinafre", "Tomate", "Queijo cottage", "Salada"],
          recipe: "**Modo de Preparo:**\n1. Bata as claras e gemas\n2. Adicione espinafre picado e tomate\n3. Despeje em frigideira antiaderente\n4. Adicione cottage por cima\n5. Cozinhe até firmar e dobre ao meio\n6. Sirva com salada verde"
        }
      ],
      ceia: [
        {
          name: "Caseína Natural",
          foods: ["200g de queijo cottage", "1 colher de linhaça", "Canela"],
          recipe: "**Modo de Preparo:**\n1. Coloque o cottage em uma tigela\n2. Adicione a linhaça moída\n3. Polvilhe canela a gosto\n4. Misture e consuma antes de dormir"
        },
        {
          name: "Iogurte Proteico",
          foods: ["1 pote de iogurte natural", "2 colheres de aveia", "Mel (opcional)"],
          recipe: "**Modo de Preparo:**\n1. Misture o iogurte com a aveia\n2. Adicione um fio de mel se desejar\n3. Deixe descansar por 5 minutos antes de consumir"
        }
      ]
    }

    // Receitas para Semana 2
    const recipesWeek2 = {
      cafeDaManha: [
        {
          name: "Mingau de Aveia com Frutas",
          foods: ["1 xícara de aveia", "200ml de leite desnatado", "1 maçã picada", "Canela", "Mel"],
          recipe: "**Modo de Preparo:**\n1. Cozinhe a aveia com leite em fogo médio\n2. Mexa constantemente por 5-7 minutos\n3. Adicione a maçã picada\n4. Polvilhe canela e mel a gosto\n5. Sirva quente"
        },
        {
          name: "Wrap de Ovo com Abacate",
          foods: ["2 ovos mexidos", "1/2 abacate", "1 tortilha integral", "Tomate", "Café"],
          recipe: "**Modo de Preparo:**\n1. Prepare os ovos mexidos\n2. Amasse o abacate com sal\n3. Espalhe o abacate na tortilha\n4. Adicione ovos e tomate picado\n5. Enrole e sirva com café"
        },
        {
          name: "Iogurte com Granola e Frutas Vermelhas",
          foods: ["200g de iogurte natural", "50g de granola", "Morangos", "Mirtilos", "Mel"],
          recipe: "**Modo de Preparo:**\n1. Coloque o iogurte em uma tigela\n2. Adicione a granola\n3. Decore com frutas vermelhas\n4. Regue com mel\n5. Sirva imediatamente"
        }
      ],
      lancheManha: [
        {
          name: "Sanduíche Natural de Atum",
          foods: ["2 fatias de pão integral", "1 lata de atum", "Alface", "Tomate", "Cenoura ralada"],
          recipe: "**Modo de Preparo:**\n1. Escorra bem o atum\n2. Monte o sanduíche com todos os ingredientes\n3. Corte ao meio e sirva"
        },
        {
          name: "Frutas com Pasta de Amendoim",
          foods: ["1 maçã", "2 colheres de pasta de amendoim", "Granola"],
          recipe: "**Modo de Preparo:**\n1. Corte a maçã em fatias\n2. Espalhe pasta de amendoim\n3. Polvilhe granola por cima"
        }
      ],
      almoco: [
        {
          name: "Peito de Peru com Batata Doce",
          foods: ["180g de peito de peru", "1 batata doce grande", "Vagem no vapor", "Salada", "Azeite"],
          recipe: "**Modo de Preparo:**\n1. Tempere o peru com ervas e limão\n2. Grelhe por 5-6 minutos de cada lado\n3. Asse a batata doce por 30 minutos\n4. Cozinhe a vagem no vapor\n5. Monte o prato com salada e azeite"
        },
        {
          name: "Tilápia Grelhada com Arroz de Couve-flor",
          foods: ["150g de tilápia", "Arroz de couve-flor", "Legumes grelhados", "Salada", "Limão"],
          recipe: "**Modo de Preparo:**\n1. Tempere a tilápia com alho e limão\n2. Grelhe por 4-5 minutos de cada lado\n3. Processe a couve-flor até virar 'arroz'\n4. Refogue levemente\n5. Grelhe os legumes e sirva"
        },
        {
          name: "Frango Xadrez Fitness",
          foods: ["150g de frango em cubos", "Pimentões coloridos", "Cebola", "Molho shoyu light", "Arroz integral"],
          recipe: "**Modo de Preparo:**\n1. Corte frango e legumes em cubos\n2. Refogue o frango até dourar\n3. Adicione os legumes\n4. Tempere com shoyu light\n5. Sirva com arroz integral"
        }
      ],
      lancheTarde: [
        {
          name: "Smoothie Verde Proteico",
          foods: ["1 scoop de whey", "Espinafre", "1 banana", "Leite de amêndoas", "Gelo"],
          recipe: "**Modo de Preparo:**\n1. Bata todos os ingredientes no liquidificador\n2. Adicione gelo a gosto\n3. Sirva imediatamente"
        },
        {
          name: "Queijo Cottage com Nozes",
          foods: ["150g de cottage", "30g de nozes", "Mel", "Canela"],
          recipe: "**Modo de Preparo:**\n1. Coloque o cottage em uma tigela\n2. Adicione as nozes picadas\n3. Regue com mel e canela"
        }
      ],
      jantar: [
        {
          name: "Hambúrguer de Frango Caseiro",
          foods: ["150g de frango moído", "Temperos", "Alface", "Tomate", "Batata doce assada"],
          recipe: "**Modo de Preparo:**\n1. Tempere o frango moído\n2. Modele os hambúrgueres\n3. Grelhe por 5 minutos de cada lado\n4. Asse a batata doce\n5. Sirva com salada"
        },
        {
          name: "Sopa de Legumes com Frango",
          foods: ["100g de frango desfiado", "Cenoura", "Abobrinha", "Batata", "Temperos"],
          recipe: "**Modo de Preparo:**\n1. Cozinhe o frango e desfie\n2. Refogue os legumes picados\n3. Adicione água e temperos\n4. Cozinhe por 20 minutos\n5. Sirva quente"
        },
        {
          name: "Salada Completa com Atum",
          foods: ["1 lata de atum", "Mix de folhas", "Tomate cereja", "Pepino", "Ovo cozido", "Azeite"],
          recipe: "**Modo de Preparo:**\n1. Monte a base com folhas\n2. Adicione atum escorrido\n3. Decore com tomate, pepino e ovo\n4. Tempere com azeite e limão"
        }
      ],
      ceia: [
        {
          name: "Chá com Biscoitos Integrais",
          foods: ["1 xícara de chá verde", "3 biscoitos integrais", "Queijo branco"],
          recipe: "**Modo de Preparo:**\n1. Prepare o chá\n2. Sirva com biscoitos e queijo"
        },
        {
          name: "Leite com Aveia",
          foods: ["200ml de leite desnatado", "2 colheres de aveia", "Canela"],
          recipe: "**Modo de Preparo:**\n1. Aqueça o leite\n2. Adicione a aveia\n3. Polvilhe canela"
        }
      ]
    }

    // Selecionar receitas baseado na semana
    const recipes = weekNumber === 1 ? recipesWeek1 : recipesWeek2

    // Gerar plano semanal variado
    const days = weekDays.map((day, index) => ({
      day,
      meals: [
        {
          name: "Café da Manhã",
          time: "07:00 - 08:00",
          ...recipes.cafeDaManha[index % recipes.cafeDaManha.length]
        },
        {
          name: "Lanche da Manhã",
          time: "10:00 - 10:30",
          ...recipes.lancheManha[index % recipes.lancheManha.length]
        },
        {
          name: "Almoço",
          time: "12:00 - 13:00",
          ...recipes.almoco[index % recipes.almoco.length]
        },
        {
          name: "Lanche da Tarde",
          time: "16:00 - 16:30",
          ...recipes.lancheTarde[index % recipes.lancheTarde.length]
        },
        {
          name: "Jantar",
          time: "19:00 - 20:00",
          ...recipes.jantar[index % recipes.jantar.length]
        },
        {
          name: "Ceia",
          time: "22:00",
          ...recipes.ceia[index % recipes.ceia.length]
        }
      ]
    }))

    return {
      calories: Math.round(adjustedCalories),
      protein,
      carbs,
      fats,
      days
    }
  }

  // Gerar plano de treino para academia
  const generateWorkoutPlan = (): WorkoutPlan => {
    const baseWorkouts = {
      lose: [
        {
          name: "Treino A - Peito e Tríceps + Cardio",
          description: "Foco em queima de gordura e tonificação",
          exercises: [
            { name: "Supino reto", sets: "3", reps: "12-15", rest: "60s" },
            { name: "Supino inclinado com halteres", sets: "3", reps: "12-15", rest: "60s" },
            { name: "Crucifixo", sets: "3", reps: "15", rest: "45s" },
            { name: "Tríceps testa", sets: "3", reps: "12-15", rest: "45s" },
            { name: "Tríceps corda", sets: "3", reps: "15", rest: "45s" },
            { name: "Esteira (corrida)", sets: "1", reps: "20 min", rest: "-" }
          ]
        },
        {
          name: "Treino B - Costas e Bíceps + Cardio",
          description: "Fortalecimento e definição",
          exercises: [
            { name: "Puxada frontal", sets: "3", reps: "12-15", rest: "60s" },
            { name: "Remada curvada", sets: "3", reps: "12-15", rest: "60s" },
            { name: "Remada unilateral", sets: "3", reps: "12", rest: "45s" },
            { name: "Rosca direta", sets: "3", reps: "12-15", rest: "45s" },
            { name: "Rosca martelo", sets: "3", reps: "15", rest: "45s" },
            { name: "Bicicleta ergométrica", sets: "1", reps: "20 min", rest: "-" }
          ]
        },
        {
          name: "Treino C - Pernas e Ombros + HIIT",
          description: "Treino intenso para membros inferiores",
          exercises: [
            { name: "Agachamento livre", sets: "4", reps: "15", rest: "60s" },
            { name: "Leg press", sets: "3", reps: "15", rest: "60s" },
            { name: "Cadeira extensora", sets: "3", reps: "15", rest: "45s" },
            { name: "Desenvolvimento com halteres", sets: "3", reps: "12", rest: "60s" },
            { name: "Elevação lateral", sets: "3", reps: "15", rest: "45s" },
            { name: "HIIT (burpees + jumping jacks)", sets: "4", reps: "30s on/30s off", rest: "-" }
          ]
        }
      ],
      maintain: [
        {
          name: "Treino A - Peito e Tríceps",
          description: "Manutenção e força",
          exercises: [
            { name: "Supino reto", sets: "4", reps: "10-12", rest: "90s" },
            { name: "Supino inclinado", sets: "3", reps: "10-12", rest: "90s" },
            { name: "Crucifixo inclinado", sets: "3", reps: "12", rest: "60s" },
            { name: "Tríceps testa", sets: "3", reps: "10-12", rest: "60s" },
            { name: "Tríceps mergulho", sets: "3", reps: "12", rest: "60s" }
          ]
        },
        {
          name: "Treino B - Costas e Bíceps",
          description: "Desenvolvimento equilibrado",
          exercises: [
            { name: "Barra fixa", sets: "4", reps: "8-10", rest: "90s" },
            { name: "Remada curvada", sets: "4", reps: "10-12", rest: "90s" },
            { name: "Puxada triângulo", sets: "3", reps: "12", rest: "60s" },
            { name: "Rosca direta", sets: "3", reps: "10-12", rest: "60s" },
            { name: "Rosca concentrada", sets: "3", reps: "12", rest: "60s" }
          ]
        },
        {
          name: "Treino C - Pernas e Ombros",
          description: "Força e estabilidade",
          exercises: [
            { name: "Agachamento livre", sets: "4", reps: "10-12", rest: "120s" },
            { name: "Leg press", sets: "4", reps: "12", rest: "90s" },
            { name: "Stiff", sets: "3", reps: "12", rest: "90s" },
            { name: "Desenvolvimento militar", sets: "4", reps: "10", rest: "90s" },
            { name: "Elevação lateral", sets: "3", reps: "12", rest: "60s" }
          ]
        }
      ],
      gain: [
        {
          name: "Treino A - Peito e Tríceps",
          description: "Hipertrofia e volume muscular",
          exercises: [
            { name: "Supino reto", sets: "4", reps: "8-10", rest: "120s" },
            { name: "Supino inclinado", sets: "4", reps: "8-10", rest: "120s" },
            { name: "Crucifixo reto", sets: "4", reps: "10-12", rest: "90s" },
            { name: "Pullover", sets: "3", reps: "12", rest: "60s" },
            { name: "Tríceps testa", sets: "4", reps: "8-10", rest: "90s" },
            { name: "Tríceps francês", sets: "3", reps: "10-12", rest: "60s" }
          ]
        },
        {
          name: "Treino B - Costas e Bíceps",
          description: "Massa e densidade muscular",
          exercises: [
            { name: "Barra fixa (com peso)", sets: "4", reps: "6-8", rest: "120s" },
            { name: "Remada curvada", sets: "4", reps: "8-10", rest: "120s" },
            { name: "Remada cavalinho", sets: "4", reps: "10-12", rest: "90s" },
            { name: "Pulldown", sets: "3", reps: "12", rest: "60s" },
            { name: "Rosca direta", sets: "4", reps: "8-10", rest: "90s" },
            { name: "Rosca scott", sets: "3", reps: "10-12", rest: "60s" }
          ]
        },
        {
          name: "Treino C - Pernas",
          description: "Desenvolvimento completo de membros inferiores",
          exercises: [
            { name: "Agachamento livre", sets: "5", reps: "6-8", rest: "180s" },
            { name: "Leg press 45°", sets: "4", reps: "10-12", rest: "120s" },
            { name: "Hack machine", sets: "4", reps: "10-12", rest: "120s" },
            { name: "Cadeira extensora", sets: "3", reps: "12-15", rest: "60s" },
            { name: "Cadeira flexora", sets: "3", reps: "12-15", rest: "60s" },
            { name: "Panturrilha em pé", sets: "4", reps: "15-20", rest: "60s" }
          ]
        },
        {
          name: "Treino D - Ombros e Trapézio",
          description: "Desenvolvimento de ombros completos",
          exercises: [
            { name: "Desenvolvimento militar", sets: "4", reps: "8-10", rest: "120s" },
            { name: "Desenvolvimento com halteres", sets: "4", reps: "10-12", rest: "90s" },
            { name: "Elevação lateral", sets: "4", reps: "12-15", rest: "60s" },
            { name: "Elevação frontal", sets: "3", reps: "12", rest: "60s" },
            { name: "Crucifixo inverso", sets: "3", reps: "12-15", rest: "60s" },
            { name: "Encolhimento com barra", sets: "4", reps: "12-15", rest: "60s" }
          ]
        }
      ]
    }

    return baseWorkouts[userData.goal]
  }

  // Gerar plano de treino em casa
  const generateHomeWorkoutPlan = (): WorkoutPlan => {
    const homeWorkouts = {
      lose: [
        {
          name: "Treino A - Peito, Tríceps e Core",
          description: "Treino em casa para queima de gordura",
          exercises: [
            { name: "Flexão de braço", sets: "4", reps: "15-20", rest: "60s" },
            { name: "Flexão diamante", sets: "3", reps: "12-15", rest: "60s" },
            { name: "Mergulho no banco/cadeira", sets: "3", reps: "15", rest: "45s" },
            { name: "Prancha", sets: "3", reps: "45-60s", rest: "45s" },
            { name: "Mountain climbers", sets: "4", reps: "30s", rest: "30s" },
            { name: "Burpees", sets: "3", reps: "15", rest: "60s" }
          ]
        },
        {
          name: "Treino B - Pernas e Glúteos",
          description: "Fortalecimento de membros inferiores",
          exercises: [
            { name: "Agachamento livre", sets: "4", reps: "20", rest: "60s" },
            { name: "Afundo alternado", sets: "3", reps: "15 cada", rest: "60s" },
            { name: "Agachamento sumô", sets: "3", reps: "20", rest: "45s" },
            { name: "Ponte de glúteo", sets: "4", reps: "20", rest: "45s" },
            { name: "Panturrilha em pé", sets: "4", reps: "25", rest: "30s" },
            { name: "Jump squats", sets: "3", reps: "15", rest: "60s" }
          ]
        },
        {
          name: "Treino C - Costas e Bíceps",
          description: "Treino funcional para costas",
          exercises: [
            { name: "Remada invertida (mesa)", sets: "4", reps: "12-15", rest: "60s" },
            { name: "Superman", sets: "3", reps: "20", rest: "45s" },
            { name: "Prancha lateral", sets: "3", reps: "30s cada", rest: "45s" },
            { name: "Rosca com mochila/peso", sets: "3", reps: "15", rest: "60s" },
            { name: "Polichinelos", sets: "4", reps: "30s", rest: "30s" },
            { name: "High knees", sets: "3", reps: "30s", rest: "30s" }
          ]
        }
      ],
      maintain: [
        {
          name: "Treino A - Superior Completo",
          description: "Manutenção de força em casa",
          exercises: [
            { name: "Flexão de braço", sets: "4", reps: "15", rest: "90s" },
            { name: "Flexão pike (ombros)", sets: "3", reps: "12", rest: "90s" },
            { name: "Mergulho no banco", sets: "3", reps: "15", rest: "60s" },
            { name: "Prancha com toque no ombro", sets: "3", reps: "20", rest: "60s" },
            { name: "Remada invertida", sets: "4", reps: "12", rest: "90s" }
          ]
        },
        {
          name: "Treino B - Inferior Completo",
          description: "Desenvolvimento equilibrado de pernas",
          exercises: [
            { name: "Agachamento livre", sets: "4", reps: "15", rest: "90s" },
            { name: "Afundo búlgaro", sets: "3", reps: "12 cada", rest: "90s" },
            { name: "Stiff unilateral", sets: "3", reps: "12 cada", rest: "60s" },
            { name: "Ponte de glúteo unilateral", sets: "3", reps: "15 cada", rest: "60s" },
            { name: "Panturrilha", sets: "4", reps: "20", rest: "45s" }
          ]
        },
        {
          name: "Treino C - Core e Cardio",
          description: "Fortalecimento do core",
          exercises: [
            { name: "Prancha", sets: "4", reps: "60s", rest: "60s" },
            { name: "Bicicleta no ar", sets: "3", reps: "30", rest: "45s" },
            { name: "Elevação de pernas", sets: "3", reps: "15", rest: "45s" },
            { name: "Russian twist", sets: "3", reps: "30", rest: "45s" },
            { name: "Burpees", sets: "4", reps: "12", rest: "60s" }
          ]
        }
      ],
      gain: [
        {
          name: "Treino A - Peito e Tríceps",
          description: "Hipertrofia em casa",
          exercises: [
            { name: "Flexão de braço (com peso)", sets: "4", reps: "12-15", rest: "120s" },
            { name: "Flexão declinada", sets: "4", reps: "10-12", rest: "120s" },
            { name: "Flexão diamante", sets: "3", reps: "12", rest: "90s" },
            { name: "Mergulho no banco", sets: "4", reps: "12-15", rest: "90s" },
            { name: "Tríceps kickback", sets: "3", reps: "15 cada", rest: "60s" }
          ]
        },
        {
          name: "Treino B - Costas e Bíceps",
          description: "Massa muscular para costas",
          exercises: [
            { name: "Remada invertida", sets: "4", reps: "12-15", rest: "120s" },
            { name: "Pull-up (se possível)", sets: "4", reps: "máximo", rest: "120s" },
            { name: "Superman com pausa", sets: "4", reps: "15", rest: "90s" },
            { name: "Rosca com peso", sets: "4", reps: "12-15", rest: "90s" },
            { name: "Rosca martelo", sets: "3", reps: "15", rest: "60s" }
          ]
        },
        {
          name: "Treino C - Pernas Completo",
          description: "Desenvolvimento de pernas em casa",
          exercises: [
            { name: "Agachamento com peso", sets: "5", reps: "15-20", rest: "120s" },
            { name: "Afundo com peso", sets: "4", reps: "12 cada", rest: "120s" },
            { name: "Agachamento búlgaro", sets: "4", reps: "12 cada", rest: "90s" },
            { name: "Stiff com peso", sets: "4", reps: "15", rest: "90s" },
            { name: "Ponte de glúteo", sets: "4", reps: "20", rest: "60s" },
            { name: "Panturrilha", sets: "4", reps: "25", rest: "45s" }
          ]
        },
        {
          name: "Treino D - Ombros e Core",
          description: "Desenvolvimento de ombros",
          exercises: [
            { name: "Flexão pike", sets: "4", reps: "12-15", rest: "120s" },
            { name: "Elevação lateral com peso", sets: "4", reps: "15", rest: "90s" },
            { name: "Elevação frontal", sets: "3", reps: "15", rest: "90s" },
            { name: "Prancha com elevação", sets: "3", reps: "45s", rest: "60s" },
            { name: "Abdominal completo", sets: "4", reps: "20", rest: "45s" }
          ]
        }
      ]
    }

    return homeWorkouts[userData.goal]
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    
    const diet = generateWeeklyDietPlan(1)
    const workout = generateWorkoutPlan()
    const homeWorkout = generateHomeWorkoutPlan()
    
    setDietPlan(diet)
    setWorkoutPlan(workout)
    setHomeWorkoutPlan(homeWorkout)
    setCurrentWeek(1)
    setStep("results")

    // Salvar no localStorage
    localStorage.setItem("fitai-data", JSON.stringify({
      userData,
      dietPlan: diet,
      workoutPlan: workout,
      homeWorkoutPlan: homeWorkout,
      currentWeek: 1
    }))
  }

  const handleWeekChange = (newWeek: number) => {
    const newDiet = generateWeeklyDietPlan(newWeek)
    setDietPlan(newDiet)
    setCurrentWeek(newWeek)
    setExpandedDay(0)
    setExpandedMeal(null)

    // Atualizar localStorage
    const saved = localStorage.getItem("fitai-data")
    if (saved) {
      const data = JSON.parse(saved)
      data.dietPlan = newDiet
      data.currentWeek = newWeek
      localStorage.setItem("fitai-data", JSON.stringify(data))
    }
  }

  const handleReset = () => {
    setStep("form")
    setUserData({
      name: "",
      age: "",
      weight: "",
      height: "",
      gender: "male",
      goal: "maintain",
      activityLevel: "moderate"
    })
    setDietPlan(null)
    setWorkoutPlan(null)
    setHomeWorkoutPlan(null)
    setExpandedDay(0)
    setExpandedMeal(null)
    setCurrentWeek(1)
    setWorkoutLocation("gym")
    localStorage.removeItem("fitai-data")
  }

  if (step === "results" && dietPlan && workoutPlan && homeWorkoutPlan) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-blue-50 to-indigo-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        {/* Header */}
        <div className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white py-6 px-4 shadow-lg">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div>
                <h1 className="text-3xl md:text-4xl font-bold flex items-center gap-2">
                  <Dumbbell className="w-8 h-8 md:w-10 md:h-10" />
                  FitAI
                </h1>
                <p className="text-cyan-100 mt-1">Seu plano semanal personalizado está pronto!</p>
              </div>
              <button
                onClick={handleReset}
                className="bg-white text-blue-600 px-6 py-2 rounded-lg font-semibold hover:bg-blue-50 transition-all duration-300 shadow-md hover:shadow-lg"
              >
                Novo Plano
              </button>
            </div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-4 py-8">
          {/* Informações do Usuário */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 mb-8">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-4 flex items-center gap-2">
              <User className="w-6 h-6 text-blue-600" />
              Olá, {userData.name}!
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-gradient-to-br from-cyan-50 to-blue-50 dark:from-gray-700 dark:to-gray-600 p-4 rounded-xl">
                <p className="text-sm text-gray-600 dark:text-gray-300">Idade</p>
                <p className="text-2xl font-bold text-gray-800 dark:text-gray-100">{userData.age} anos</p>
              </div>
              <div className="bg-gradient-to-br from-cyan-50 to-blue-50 dark:from-gray-700 dark:to-gray-600 p-4 rounded-xl">
                <p className="text-sm text-gray-600 dark:text-gray-300">Peso</p>
                <p className="text-2xl font-bold text-gray-800 dark:text-gray-100">{userData.weight} kg</p>
              </div>
              <div className="bg-gradient-to-br from-cyan-50 to-blue-50 dark:from-gray-700 dark:to-gray-600 p-4 rounded-xl">
                <p className="text-sm text-gray-600 dark:text-gray-300">Altura</p>
                <p className="text-2xl font-bold text-gray-800 dark:text-gray-100">{userData.height} cm</p>
              </div>
              <div className="bg-gradient-to-br from-cyan-50 to-blue-50 dark:from-gray-700 dark:to-gray-600 p-4 rounded-xl">
                <p className="text-sm text-gray-600 dark:text-gray-300">Objetivo</p>
                <p className="text-2xl font-bold text-gray-800 dark:text-gray-100">
                  {userData.goal === "lose" ? "Emagrecer" : userData.goal === "gain" ? "Ganhar" : "Manter"}
                </p>
              </div>
            </div>
          </div>

          {/* Plano de Dieta Semanal */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 mb-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100 flex items-center gap-2">
                <Apple className="w-6 h-6 text-green-600" />
                Plano de Dieta - Semana {currentWeek}
              </h2>
              <div className="flex gap-2">
                <button
                  onClick={() => handleWeekChange(1)}
                  className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                    currentWeek === 1
                      ? "bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-lg"
                      : "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
                  }`}
                >
                  Semana 1
                </button>
                <button
                  onClick={() => handleWeekChange(2)}
                  className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                    currentWeek === 2
                      ? "bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-lg"
                      : "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
                  }`}
                >
                  Semana 2
                </button>
              </div>
            </div>

            {/* Macros */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              <div className="bg-gradient-to-br from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20 p-4 rounded-xl border-2 border-orange-200 dark:border-orange-800">
                <div className="flex items-center gap-2 mb-2">
                  <Flame className="w-5 h-5 text-orange-600" />
                  <p className="text-sm font-semibold text-gray-700 dark:text-gray-300">Calorias</p>
                </div>
                <p className="text-3xl font-bold text-orange-600">{dietPlan.calories}</p>
                <p className="text-xs text-gray-600 dark:text-gray-400">kcal/dia</p>
              </div>
              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 p-4 rounded-xl border-2 border-blue-200 dark:border-blue-800">
                <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Proteínas</p>
                <p className="text-3xl font-bold text-blue-600">{dietPlan.protein}g</p>
                <p className="text-xs text-gray-600 dark:text-gray-400">por dia</p>
              </div>
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 p-4 rounded-xl border-2 border-green-200 dark:border-green-800">
                <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Carboidratos</p>
                <p className="text-3xl font-bold text-green-600">{dietPlan.carbs}g</p>
                <p className="text-xs text-gray-600 dark:text-gray-400">por dia</p>
              </div>
              <div className="bg-gradient-to-br from-yellow-50 to-amber-50 dark:from-yellow-900/20 dark:to-amber-900/20 p-4 rounded-xl border-2 border-yellow-200 dark:border-yellow-800">
                <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Gorduras</p>
                <p className="text-3xl font-bold text-yellow-600">{dietPlan.fats}g</p>
                <p className="text-xs text-gray-600 dark:text-gray-400">por dia</p>
              </div>
            </div>

            {/* Dias da Semana - Tabs */}
            <div className="mb-6">
              <div className="flex gap-2 overflow-x-auto pb-2">
                {dietPlan.days && dietPlan.days.length > 0 && dietPlan.days.map((dayPlan, index) => (
                  <button
                    key={index}
                    onClick={() => setExpandedDay(index)}
                    className={`px-4 py-2 rounded-lg font-semibold whitespace-nowrap transition-all ${
                      expandedDay === index
                        ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg"
                        : "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
                    }`}
                  >
                    {dayPlan.day}
                  </button>
                ))}
              </div>
            </div>

            {/* Refeições do Dia Selecionado */}
            <div className="space-y-4">
              {dietPlan.days && dietPlan.days[expandedDay] && dietPlan.days[expandedDay].meals && dietPlan.days[expandedDay].meals.map((meal, index) => {
                const mealKey = `${expandedDay}-${index}`
                const isExpanded = expandedMeal === mealKey

                return (
                  <div key={index} className="bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-700 dark:to-gray-600 rounded-xl border border-gray-200 dark:border-gray-600 overflow-hidden">
                    <button
                      onClick={() => setExpandedMeal(isExpanded ? null : mealKey)}
                      className="w-full p-5 flex items-center justify-between hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors"
                    >
                      <div className="flex-1 text-left">
                        <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100">{meal.name}</h3>
                        <div className="flex items-center gap-1 text-sm text-gray-600 dark:text-gray-300 mt-1">
                          <Clock className="w-4 h-4" />
                          {meal.time}
                        </div>
                      </div>
                      {isExpanded ? (
                        <ChevronUp className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                      )}
                    </button>

                    {isExpanded && (
                      <div className="px-5 pb-5 space-y-4">
                        {/* Ingredientes */}
                        <div>
                          <h4 className="font-semibold text-gray-800 dark:text-gray-100 mb-2">📋 Ingredientes:</h4>
                          <ul className="space-y-2">
                            {meal.foods && meal.foods.length > 0 ? (
                              meal.foods.map((food, foodIndex) => (
                                <li key={foodIndex} className="flex items-start gap-2 text-gray-700 dark:text-gray-300">
                                  <span className="text-green-600 mt-1">•</span>
                                  <span>{food}</span>
                                </li>
                              ))
                            ) : (
                              <li className="text-gray-500 dark:text-gray-400">Nenhum ingrediente disponível</li>
                            )}
                          </ul>
                        </div>

                        {/* Receita */}
                        {meal.recipe && (
                          <div className="bg-white dark:bg-gray-800 p-4 rounded-lg">
                            <div className="text-gray-700 dark:text-gray-300 whitespace-pre-line">
                              {meal.recipe}
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>

          {/* Plano de Treino */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-6 flex items-center gap-2">
              <Dumbbell className="w-6 h-6 text-purple-600" />
              Plano de Treino Personalizado
            </h2>

            {/* Seletor de Local de Treino */}
            <div className="flex gap-4 mb-6">
              <button
                onClick={() => setWorkoutLocation("gym")}
                className={`flex-1 py-3 px-6 rounded-xl font-semibold transition-all flex items-center justify-center gap-2 ${
                  workoutLocation === "gym"
                    ? "bg-gradient-to-r from-purple-500 to-indigo-600 text-white shadow-lg"
                    : "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
                }`}
              >
                <Building2 className="w-5 h-5" />
                Treino na Academia
              </button>
              <button
                onClick={() => setWorkoutLocation("home")}
                className={`flex-1 py-3 px-6 rounded-xl font-semibold transition-all flex items-center justify-center gap-2 ${
                  workoutLocation === "home"
                    ? "bg-gradient-to-r from-purple-500 to-indigo-600 text-white shadow-lg"
                    : "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
                }`}
              >
                <Home className="w-5 h-5" />
                Treino em Casa
              </button>
            </div>

            {/* Treinos */}
            <div className="space-y-6">
              {(workoutLocation === "gym" ? workoutPlan : homeWorkoutPlan).map((workout, index) => (
                <div key={index} className="bg-gradient-to-br from-purple-50 to-indigo-50 dark:from-purple-900/20 dark:to-indigo-900/20 p-6 rounded-xl border-2 border-purple-200 dark:border-purple-800">
                  <div className="mb-4">
                    <h3 className="text-xl font-bold text-gray-800 dark:text-gray-100 mb-1">{workout.name}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{workout.description}</p>
                  </div>
                  <div className="space-y-3">
                    {workout.exercises && workout.exercises.length > 0 ? (
                      workout.exercises.map((exercise, exIndex) => (
                        <div key={exIndex} className="bg-white dark:bg-gray-700 p-4 rounded-lg shadow-sm">
                          <div className="flex items-start justify-between flex-wrap gap-2">
                            <div className="flex-1">
                              <p className="font-semibold text-gray-800 dark:text-gray-100">{exercise.name}</p>
                            </div>
                            <div className="flex gap-4 text-sm">
                              <span className="text-gray-600 dark:text-gray-300">
                                <strong>Séries:</strong> {exercise.sets}
                              </span>
                              <span className="text-gray-600 dark:text-gray-300">
                                <strong>Reps:</strong> {exercise.reps}
                              </span>
                              <span className="text-gray-600 dark:text-gray-300">
                                <strong>Descanso:</strong> {exercise.rest}
                              </span>
                            </div>
                          </div>
                        </div>
                      ))
                    ) : (
                      <p className="text-gray-500 dark:text-gray-400">Nenhum exercício disponível</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Footer */}
          <div className="mt-8 text-center">
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              💪 Lembre-se: consistência é a chave para o sucesso! Consulte um profissional antes de iniciar.
            </p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 via-blue-50 to-indigo-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="bg-gradient-to-r from-cyan-500 to-blue-600 p-3 rounded-2xl shadow-lg">
              <Dumbbell className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-5xl font-bold bg-gradient-to-r from-cyan-600 to-blue-600 bg-clip-text text-transparent">
              FitAI
            </h1>
          </div>
          <p className="text-gray-600 dark:text-gray-300 text-lg">
            Seu personal trainer e nutricionista com inteligência artificial
          </p>
        </div>

        {/* Formulário */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Nome */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                <User className="w-4 h-4 inline mr-2" />
                Nome
              </label>
              <input
                type="text"
                required
                value={userData.name}
                onChange={(e) => setUserData({ ...userData, name: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-100 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:focus:ring-blue-800 transition-all outline-none"
                placeholder="Seu nome"
              />
            </div>

            {/* Idade, Peso, Altura */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  <Calendar className="w-4 h-4 inline mr-2" />
                  Idade
                </label>
                <input
                  type="number"
                  required
                  min="10"
                  max="100"
                  value={userData.age}
                  onChange={(e) => setUserData({ ...userData, age: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-100 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:focus:ring-blue-800 transition-all outline-none"
                  placeholder="25"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  <TrendingUp className="w-4 h-4 inline mr-2" />
                  Peso (kg)
                </label>
                <input
                  type="number"
                  required
                  min="30"
                  max="300"
                  step="0.1"
                  value={userData.weight}
                  onChange={(e) => setUserData({ ...userData, weight: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-100 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:focus:ring-blue-800 transition-all outline-none"
                  placeholder="70"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                  <Activity className="w-4 h-4 inline mr-2" />
                  Altura (cm)
                </label>
                <input
                  type="number"
                  required
                  min="100"
                  max="250"
                  value={userData.height}
                  onChange={(e) => setUserData({ ...userData, height: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-100 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:focus:ring-blue-800 transition-all outline-none"
                  placeholder="175"
                />
              </div>
            </div>

            {/* Gênero */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                Gênero
              </label>
              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setUserData({ ...userData, gender: "male" })}
                  className={`py-3 px-4 rounded-xl font-semibold transition-all ${
                    userData.gender === "male"
                      ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg"
                      : "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
                  }`}
                >
                  Masculino
                </button>
                <button
                  type="button"
                  onClick={() => setUserData({ ...userData, gender: "female" })}
                  className={`py-3 px-4 rounded-xl font-semibold transition-all ${
                    userData.gender === "female"
                      ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg"
                      : "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
                  }`}
                >
                  Feminino
                </button>
              </div>
            </div>

            {/* Objetivo */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                <Target className="w-4 h-4 inline mr-2" />
                Objetivo
              </label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <button
                  type="button"
                  onClick={() => setUserData({ ...userData, goal: "lose" })}
                  className={`py-3 px-4 rounded-xl font-semibold transition-all ${
                    userData.goal === "lose"
                      ? "bg-gradient-to-r from-orange-500 to-red-500 text-white shadow-lg"
                      : "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
                  }`}
                >
                  Emagrecer
                </button>
                <button
                  type="button"
                  onClick={() => setUserData({ ...userData, goal: "maintain" })}
                  className={`py-3 px-4 rounded-xl font-semibold transition-all ${
                    userData.goal === "maintain"
                      ? "bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg"
                      : "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
                  }`}
                >
                  Manter
                </button>
                <button
                  type="button"
                  onClick={() => setUserData({ ...userData, goal: "gain" })}
                  className={`py-3 px-4 rounded-xl font-semibold transition-all ${
                    userData.goal === "gain"
                      ? "bg-gradient-to-r from-purple-500 to-indigo-500 text-white shadow-lg"
                      : "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
                  }`}
                >
                  Ganhar Massa
                </button>
              </div>
            </div>

            {/* Nível de Atividade */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                <Activity className="w-4 h-4 inline mr-2" />
                Nível de Atividade Física
              </label>
              <select
                value={userData.activityLevel}
                onChange={(e) => setUserData({ ...userData, activityLevel: e.target.value as any })}
                className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-100 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:focus:ring-blue-800 transition-all outline-none"
              >
                <option value="sedentary">Sedentário (pouco ou nenhum exercício)</option>
                <option value="light">Leve (exercício 1-3 dias/semana)</option>
                <option value="moderate">Moderado (exercício 3-5 dias/semana)</option>
                <option value="active">Ativo (exercício 6-7 dias/semana)</option>
                <option value="veryActive">Muito Ativo (exercício intenso diário)</option>
              </select>
            </div>

            {/* Botão Submit */}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300"
            >
              Gerar Meu Plano Semanal Personalizado 🚀
            </button>
          </form>
        </div>

        {/* Footer */}
        <div className="text-center mt-6">
          <p className="text-gray-600 dark:text-gray-400 text-sm">
            🔒 Seus dados são salvos localmente no seu navegador
          </p>
        </div>
      </div>
    </div>
  )
}
