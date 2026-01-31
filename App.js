import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  Dimensions,
  Animated,
  Easing,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
  FlatList,
  ScrollView,
  SafeAreaView
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import {
  Compass,
  ArrowRight,
  ChevronRight,
  User,
  Calendar,
  Check,
  ArrowLeft,
  Moon,
  Wind,
  Zap,
  Brain,
  Clock,
  Play,
  Settings,
  Bell,
  Target,
  Flame,
  Timer,
  Activity,
  Award,
  Sparkles
} from 'lucide-react-native';
import {
  useFonts,
  Outfit_300Light,
  Outfit_400Regular,
  Outfit_500Medium,
  Outfit_600SemiBold
} from '@expo-google-fonts/outfit';
import {
  CormorantGaramond_600SemiBold_Italic,
  CormorantGaramond_700Bold
} from '@expo-google-fonts/cormorant-garamond';
import * as SplashScreen from 'expo-splash-screen';

SplashScreen.preventAutoHideAsync();

const { width, height } = Dimensions.get('window');

const STEPS = {
  WELCOME: 'welcome',
  NAME: 'name',
  AGE: 'age',
  SHARPEN: 'sharpen',
  DURATION: 'duration',
  PROCESSING: 'processing',
  DASHBOARD: 'dashboard'
};

const ITEM_SIZE = 80;

const GOALS = [
  'Focus',
  'Memory',
  'Emotional control',
  'Stress tolerance',
  'Pattern recognition'
];

const DURATIONS = [
  { label: '3 min', sub: 'Micro-dose of focus', icon: Zap, emoji: '⚡' },
  { label: '5 min', sub: 'Deep dive session', icon: Flame, emoji: '🔥' },
  { label: '7 min', sub: 'Complete cognitive recalibration', icon: Brain, emoji: '🧠' }
];

const DRILLS = [
  { name: 'Focus', time: '90 sec', icon: Target, color: '#7edec1' },
  { name: 'Memory', time: '120 sec', icon: Brain, color: '#818cf8' },
  { name: 'Stress', time: '60 sec', icon: Wind, color: '#fbbf24' },
  { name: 'Emotion', time: '60 sec', icon: Moon, color: '#f472b6' }
];

export default function App() {
  const [fontsLoaded] = useFonts({
    Outfit_300Light,
    Outfit_400Regular,
    Outfit_500Medium,
    Outfit_600SemiBold,
    CormorantGaramond_600SemiBold_Italic,
    CormorantGaramond_700Bold,
  });

  const [currentStep, setCurrentStep] = useState(STEPS.WELCOME);
  const [userData, setUserData] = useState({ name: '', age: '25', goals: [], duration: '' });

  // Common Animations
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(40)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const progressAnim = useRef(new Animated.Value(0)).current;
  const scrollX = useRef(new Animated.Value(0)).current;

  // Constellation Synthesis Animations
  const constScale = useRef(new Animated.Value(0.8)).current;
  const constOpacity = useRef(new Animated.Value(0)).current;
  const constLineProgress = useRef(new Animated.Value(0)).current;

  // Dashboard Staggered Animations
  const dashHeaderFade = useRef(new Animated.Value(0)).current;
  const dashCardSlide = useRef(new Animated.Value(50)).current;
  const dashWorkoutFade = useRef(new Animated.Value(0)).current;
  const workoutProgress = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (fontsLoaded) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.05,
            duration: 6000,
            easing: Easing.inOut(Easing.sin),
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 6000,
            easing: Easing.inOut(Easing.sin),
            useNativeDriver: true,
          })
        ])
      ).start();
    }
  }, [fontsLoaded]);

  const triggerStepTransition = useCallback(() => {
    fadeAnim.setValue(0);
    slideAnim.setValue(30);
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, slideAnim]);

  const onLayoutRootView = useCallback(async () => {
    if (fontsLoaded) {
      await SplashScreen.hideAsync();
      triggerStepTransition();
    }
  }, [fontsLoaded, triggerStepTransition]);

  const handleNextStep = (nextStep) => {
    const stepIndices = { [STEPS.NAME]: 0.2, [STEPS.AGE]: 0.4, [STEPS.SHARPEN]: 0.6, [STEPS.DURATION]: 0.8, [STEPS.DASHBOARD]: 1 };
    if (stepIndices[nextStep]) {
      Animated.timing(progressAnim, {
        toValue: stepIndices[nextStep],
        duration: 800,
        useNativeDriver: false,
      }).start();
    }

    if (nextStep === STEPS.PROCESSING) {
      setCurrentStep(STEPS.PROCESSING);

      constOpacity.setValue(0);
      constLineProgress.setValue(0);
      constScale.setValue(0.9);

      // Synthesis Sequence
      Animated.sequence([
        // Dots appear
        Animated.timing(constOpacity, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
        // Connections grow
        Animated.timing(constLineProgress, {
          toValue: 1,
          duration: 2000,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        // Zoom away gently
        Animated.parallel([
          Animated.timing(constScale, {
            toValue: 1.2,
            duration: 1500,
            easing: Easing.out(Easing.cubic),
            useNativeDriver: true,
          }),
          Animated.timing(constOpacity, {
            toValue: 0,
            duration: 1000,
            delay: 500,
            useNativeDriver: true,
          })
        ])
      ]).start(() => {
        setCurrentStep(STEPS.DASHBOARD);

        // Staggered Dashboard Entrance
        dashHeaderFade.setValue(0);
        dashCardSlide.setValue(40);
        dashWorkoutFade.setValue(0);
        workoutProgress.setValue(0);

        Animated.stagger(200, [
          Animated.timing(dashHeaderFade, {
            toValue: 1,
            duration: 800,
            useNativeDriver: true,
          }),
          Animated.timing(dashCardSlide, {
            toValue: 0,
            duration: 1000,
            easing: Easing.out(Easing.back(1)),
            useNativeDriver: true,
          }),
          Animated.timing(dashWorkoutFade, {
            toValue: 1,
            duration: 800,
            useNativeDriver: true,
          }),
          Animated.timing(workoutProgress, {
            toValue: 0.15,
            duration: 1500,
            easing: Easing.out(Easing.cubic),
            useNativeDriver: false,
          })
        ]).start();
      });
      return;
    }

    setCurrentStep(nextStep);
    if (nextStep !== STEPS.DASHBOARD && nextStep !== STEPS.PROCESSING) {
      triggerStepTransition();
    }
  };

  const handlePrevStep = (prevStep) => {
    const stepIndices = { [STEPS.WELCOME]: 0, [STEPS.NAME]: 0.2, [STEPS.AGE]: 0.4, [STEPS.SHARPEN]: 0.6, [STEPS.DURATION]: 0.8 };
    if (stepIndices[prevStep] !== undefined) {
      Animated.timing(progressAnim, {
        toValue: stepIndices[prevStep],
        duration: 800,
        useNativeDriver: false,
      }).start();
    }
    setCurrentStep(prevStep);
    triggerStepTransition();
  };

  const toggleGoal = (goal) => {
    setUserData(prev => {
      const currentGoals = [...prev.goals];
      const index = currentGoals.indexOf(goal);
      if (index > -1) {
        currentGoals.splice(index, 1);
      } else if (currentGoals.length < 3) {
        currentGoals.push(goal);
      }
      return { ...prev, goals: currentGoals };
    });
  };

  if (!fontsLoaded) return null;

  const renderBackButton = (onPress) => (
    <TouchableOpacity style={styles.aestheticBackButton} onPress={onPress}>
      <View style={styles.backButtonInner}>
        <ArrowLeft color="#5da38b" size={20} strokeWidth={2} />
      </View>
    </TouchableOpacity>
  );

  const renderWelcome = () => (
    <Animated.View style={[styles.content, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
      <View style={styles.topSection}>
        <View style={styles.logoRow}>
          <Compass color="#5da38b" size={24} strokeWidth={1.5} />
          <Text style={styles.appName}>ISOMIND</Text>
        </View>
      </View>

      <View style={styles.middleSection}>
        <Text style={styles.quote}>"The soul usually knows{'\n'}how to heal itself."</Text>
        <Text style={styles.headline}>Evolve beyond{'\n'}the noise.</Text>
        <View style={styles.divider} />
        <Text style={styles.subtext}>A sanctuary for cognitive mastery. Refine your focus, find your depth, and reclaim the architecture of your mind.</Text>
      </View>

      <View style={styles.bottomSection}>
        <TouchableOpacity style={styles.mainButton} activeOpacity={0.88} onPress={() => handleNextStep(STEPS.NAME)}>
          <LinearGradient colors={['#1a3a32', '#0c221d']} style={styles.buttonGradient}>
            <Text style={styles.buttonText}>Enter Your Sanctuary</Text>
            <ArrowRight color="#5da38b" size={20} strokeWidth={2} />
          </LinearGradient>
        </TouchableOpacity>
        <TouchableOpacity style={styles.secondaryButton}>
          <Text style={styles.secondaryButtonText}>Returning home? <Text style={styles.signInText}>Sign In</Text></Text>
        </TouchableOpacity>
      </View>
    </Animated.View>
  );

  const renderNameStep = () => (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.onboardingContainer}>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <Animated.View style={[styles.onboardingContent, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
          {renderBackButton(() => handlePrevStep(STEPS.WELCOME))}
          <View style={styles.stepHeader}>
            <User color="#5da38b" size={32} strokeWidth={1.5} />
            <Text style={styles.stepTitle}>Begin with a name</Text>
            <Text style={styles.stepSubtitle}>How should your sanctuary address you?</Text>
          </View>
          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.textInput}
              placeholder="Your name"
              placeholderTextColor="rgba(141, 163, 156, 0.4)"
              value={userData.name}
              onChangeText={(text) => setUserData({ ...userData, name: text })}
              autoFocus
              selectionColor="#7edec1"
            />
            <View style={styles.inputUnderline} />
          </View>
          <TouchableOpacity style={[styles.continueButton, !userData.name && styles.buttonDisabled]} disabled={!userData.name} onPress={() => handleNextStep(STEPS.AGE)}>
            <Text style={styles.continueText}>Continue</Text>
            <ChevronRight color="#fff" size={20} />
          </TouchableOpacity>
        </Animated.View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );

  const renderAgeStep = () => {
    const ages = Array.from({ length: 83 }, (_, i) => i + 18);
    return (
      <Animated.View style={[styles.onboardingContent, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
        {renderBackButton(() => handlePrevStep(STEPS.NAME))}
        <View style={styles.stepHeader}>
          <Calendar color="#5da38b" size={32} strokeWidth={1.5} />
          <Text style={styles.stepTitle}>The gift of time</Text>
          <Text style={styles.stepSubtitle}>Sharing your age helps us refine the wisdom shared.</Text>
        </View>
        <View style={styles.agePickerWrapper}>
          <Animated.FlatList
            data={ages}
            horizontal
            showsHorizontalScrollIndicator={false}
            snapToInterval={ITEM_SIZE}
            decelerationRate="fast"
            contentContainerStyle={styles.ageListPadding}
            keyExtractor={(item) => item.toString()}
            onScroll={Animated.event(
              [{ nativeEvent: { contentOffset: { x: scrollX } } }],
              { useNativeDriver: true }
            )}
            onMomentumScrollEnd={(ev) => {
              const index = Math.round(ev.nativeEvent.contentOffset.x / ITEM_SIZE);
              setUserData({ ...userData, age: ages[index].toString() });
            }}
            renderItem={({ item, index }) => {
              const inputRange = [(index - 1) * ITEM_SIZE, index * ITEM_SIZE, (index + 1) * ITEM_SIZE];
              const scale = scrollX.interpolate({ inputRange, outputRange: [0.6, 1.25, 0.6], extrapolate: 'clamp' });
              const opacity = scrollX.interpolate({ inputRange, outputRange: [0.2, 1, 0.2], extrapolate: 'clamp' });
              return (
                <View style={styles.ageItemContainer}>
                  <Animated.View style={[styles.ageItem, { transform: [{ scale }], opacity }]}>
                    <Text style={styles.ageTextSelected}>{item}</Text>
                  </Animated.View>
                </View>
              );
            }}
          />
          <View style={styles.ageCenterIndicator} pointerEvents="none" />
        </View>
        <TouchableOpacity style={[styles.continueButton, !userData.age && styles.buttonDisabled]} disabled={!userData.age} onPress={() => handleNextStep(STEPS.SHARPEN)}>
          <Text style={styles.continueText}>Continue</Text>
          <ChevronRight color="#fff" size={20} />
        </TouchableOpacity>
      </Animated.View>
    );
  };

  const renderSharpenStep = () => {
    const isComplete = userData.goals.length === 3;
    return (
      <Animated.View style={[styles.onboardingContent, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
        {renderBackButton(() => handlePrevStep(STEPS.AGE))}
        <View style={styles.stepHeader}>
          <Target color="#5da38b" size={32} strokeWidth={1.5} />
          <Text style={styles.stepTitle}>What do you want{'\n'}to sharpen?</Text>
          <Text style={styles.stepSubtitle}>Select exactly three aspects of your mind to refine.</Text>
        </View>
        <View style={styles.goalsWrapper}>
          {GOALS.map((goal) => {
            const isSelected = userData.goals.includes(goal);
            return (
              <TouchableOpacity key={goal} style={[styles.goalCard, isSelected && styles.goalSelected]} onPress={() => toggleGoal(goal)}>
                <Text style={[styles.goalText, isSelected && styles.goalTextSelected]}>{goal}</Text>
                <View style={[styles.checkbox, isSelected && styles.checkboxActive]}>
                  {isSelected && <Check color="#fff" size={14} strokeWidth={3} />}
                </View>
              </TouchableOpacity>
            );
          })}
        </View>
        <TouchableOpacity style={[styles.continueButton, !isComplete && styles.buttonDisabled]} disabled={!isComplete} onPress={() => handleNextStep(STEPS.DURATION)}>
          <Text style={styles.continueText}>{isComplete ? 'Continue' : `Select ${3 - userData.goals.length} More`}</Text>
          <ChevronRight color="#fff" size={20} />
        </TouchableOpacity>
      </Animated.View>
    );
  };

  const renderDurationStep = () => (
    <Animated.View style={[styles.onboardingContent, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
      {renderBackButton(() => handlePrevStep(STEPS.SHARPEN))}
      <View style={styles.stepHeader}>
        <Timer color="#5da38b" size={32} strokeWidth={1.5} />
        <Text style={styles.stepTitle}>How much time{'\n'}can you handle?</Text>
        <Text style={styles.stepSubtitle}>Choose your daily commitment to the sanctuary.</Text>
      </View>
      <View style={styles.durationWrapper}>
        {DURATIONS.map((d) => {
          const isSelected = userData.duration === d.label;
          return (
            <TouchableOpacity key={d.label} style={[styles.durationCard, isSelected && styles.durationSelected]} onPress={() => setUserData({ ...userData, duration: d.label })}>
              <View style={[styles.durationIconBox, { backgroundColor: isSelected ? 'rgba(126, 222, 193, 0.15)' : 'rgba(255,255,255,0.03)' }]}>
                <d.icon color={isSelected ? '#7edec1' : '#5da38b'} size={24} />
              </View>
              <View style={styles.durationTextBody}>
                <View style={styles.durationLabelRow}>
                  <Text style={[styles.durationLabel, isSelected && styles.durationLabelSelected]}>{d.label}</Text>
                  <Text style={styles.durationEmoji}>{d.emoji}</Text>
                </View>
                <Text style={styles.durationSub}>{d.sub}</Text>
              </View>
              {isSelected && <Check color="#5da38b" size={20} strokeWidth={3} />}
            </TouchableOpacity>
          );
        })}
      </View>
      <TouchableOpacity style={[styles.continueButton, !userData.duration && styles.buttonDisabled]} disabled={!userData.duration} onPress={() => handleNextStep(STEPS.PROCESSING)}>
        <Text style={styles.continueText}>Forge Sanctuary</Text>
        <ChevronRight color="#fff" size={20} />
      </TouchableOpacity>
    </Animated.View>
  );

  const renderProcessing = () => {
    return (
      <View style={styles.synthesisContainer}>
        <Animated.View style={[styles.constellation, { opacity: constOpacity, transform: [{ scale: constScale }] }]}>
          {/* Ethereal Neural Points */}
          <View style={[styles.neuralPoint, { top: '30%', left: '25%' }]} />
          <View style={[styles.neuralPoint, { top: '20%', left: '60%' }]} />
          <View style={[styles.neuralPoint, { top: '55%', left: '40%' }]} />
          <View style={[styles.neuralPoint, { top: '45%', left: '75%' }]} />
          <View style={[styles.neuralPoint, { top: '80%', left: '30%' }]} />
          <View style={[styles.neuralPoint, { top: '70%', left: '65%' }]} />

          <View style={styles.synthesisTextSection}>
            <Sparkles color="#7edec1" size={28} style={{ marginBottom: 15 }} />
            <Text style={styles.synthesisTitle}>Synthesizing Sanctuary</Text>
            <Text style={styles.synthesisSubtitle}>Architecting your cognitive space...</Text>
          </View>
        </Animated.View>
      </View>
    );
  };

  const renderDashboard = () => (
    <View style={styles.dashboardMain}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.dashboardScroll}>
        <SafeAreaView>
          <Animated.View style={[styles.header, { opacity: dashHeaderFade }]}>
            <View>
              <Text style={styles.greetingHeader}>Good Evening,</Text>
              <Text style={styles.userNameHeader}>{userData.name || 'Seeker'}</Text>
            </View>
            <View style={styles.headerIcons}>
              <TouchableOpacity style={styles.iconCircle}><Bell color="#fff" size={20} /></TouchableOpacity>
              <TouchableOpacity style={[styles.iconCircle, { marginLeft: 12 }]}><Settings color="#fff" size={20} /></TouchableOpacity>
            </View>
          </Animated.View>

          <Animated.View style={[styles.workoutCard, { opacity: dashWorkoutFade, transform: [{ translateY: dashCardSlide }] }]}>
            <LinearGradient colors={['#1a3a32', '#0c221d']} style={styles.workoutGradient}>
              <View style={styles.workoutHeader}>
                <View>
                  <Text style={styles.workoutTitle}>Today's Mental Workout</Text>
                  <Text style={styles.workoutProgressText}>0/4 drills completed</Text>
                </View>
                <View style={styles.workoutTimerBox}>
                  <Clock color="#7edec1" size={16} />
                  <Text style={styles.workoutTimerText}>{userData.duration || '5 min'}</Text>
                </View>
              </View>
              <View style={styles.workoutBarBg}>
                <Animated.View style={[styles.workoutBarFill, { width: workoutProgress.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] }) }]} />
              </View>
              <View style={styles.drillsList}>
                {DRILLS.map((drill, idx) => (
                  <View key={idx} style={styles.drillRow}>
                    <View style={styles.drillInfo}>
                      <View style={[styles.drillIconBox, { backgroundColor: drill.color + '20' }]}>
                        <drill.icon color={drill.color} size={16} strokeWidth={2.5} />
                      </View>
                      <Text style={styles.drillName}>{drill.name}</Text>
                    </View>
                    <Text style={styles.drillTime}>{drill.time}</Text>
                  </View>
                ))}
              </View>
              <TouchableOpacity style={styles.startWorkoutBtn} activeOpacity={0.8}>
                <LinearGradient colors={['#7edec1', '#5da38b']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }} style={styles.startWorkoutGrad}>
                  <Text style={styles.startWorkoutText}>Start Workout</Text>
                  <Play color="#081c17" size={20} fill="#081c17" />
                </LinearGradient>
              </TouchableOpacity>
            </LinearGradient>
          </Animated.View>

          <Animated.View style={[styles.statsSummaryRow, { opacity: dashWorkoutFade, transform: [{ translateY: dashCardSlide }] }]}>
            <View style={styles.summaryBox}>
              <Activity color="#5da38b" size={20} />
              <View style={{ marginLeft: 12 }}>
                <Text style={styles.summaryValue}>142</Text>
                <Text style={styles.summaryLabel}>Mind Score</Text>
              </View>
            </View>
            <View style={styles.summaryBox}>
              <Award color="#5da38b" size={20} />
              <View style={{ marginLeft: 12 }}>
                <Text style={styles.summaryValue}>12d</Text>
                <Text style={styles.summaryLabel}>Streak</Text>
              </View>
            </View>
          </Animated.View>

          <Animated.Text style={[styles.sectionTitle, { opacity: dashWorkoutFade }]}>Cognitive Paths</Animated.Text>
          <Animated.ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categoriesScroll} style={{ opacity: dashWorkoutFade }}>
            {[
              { name: 'Breath', icon: Wind, color: '#7edec1' },
              { name: 'Sleep', icon: Moon, color: '#818cf8' },
              { name: 'Energy', icon: Zap, color: '#fbbf24' },
              { name: 'Zen', icon: Brain, color: '#f472b6' }
            ].map((cat, idx) => (
              <TouchableOpacity key={idx} style={styles.workoutCategoryCard}>
                <View style={[styles.catIconBox, { backgroundColor: cat.color + '20' }]}>
                  <cat.icon color={cat.color} size={24} />
                </View>
                <Text style={styles.catName}>{cat.name}</Text>
              </TouchableOpacity>
            ))}
          </Animated.ScrollView>
          <View style={{ height: 130 }} />
        </SafeAreaView>
      </ScrollView>

      <Animated.View style={[styles.tabBarContainer, { opacity: dashWorkoutFade }]}>
        <View style={styles.tabBar}>
          <TouchableOpacity style={styles.tabItem}><Compass color="#5da38b" size={26} /><View style={styles.tabDot} /></TouchableOpacity>
          <TouchableOpacity style={styles.tabItem}><Brain color="#8da39c" size={26} /></TouchableOpacity>
          <TouchableOpacity style={styles.tabItem}><Zap color="#8da39c" size={26} /></TouchableOpacity>
          <TouchableOpacity style={styles.tabItem}><User color="#8da39c" size={26} /></TouchableOpacity>
        </View>
      </Animated.View>
    </View>
  );

  return (
    <View style={styles.container} onLayout={onLayoutRootView}>
      <StatusBar style="light" />
      <LinearGradient colors={['#040d0a', '#0a1a15', '#12261f']} style={styles.background} />
      <Animated.View style={[styles.orb, styles.orb1, { transform: [{ scale: pulseAnim }], opacity: 0.05 }]} />
      <Animated.View style={[styles.orb, styles.orb2, { transform: [{ scale: pulseAnim }], opacity: 0.05 }]} />

      {currentStep !== STEPS.WELCOME && currentStep !== STEPS.DASHBOARD && currentStep !== STEPS.PROCESSING && (
        <View style={styles.progressBarContainer}>
          <Animated.View style={[styles.progressBar, { width: progressAnim.interpolate({ inputRange: [0, 1], outputRange: ['0%', '100%'] }) }]} />
        </View>
      )}

      {currentStep === STEPS.WELCOME && renderWelcome()}
      {currentStep === STEPS.NAME && renderNameStep()}
      {currentStep === STEPS.AGE && renderAgeStep()}
      {currentStep === STEPS.SHARPEN && renderSharpenStep()}
      {currentStep === STEPS.DURATION && renderDurationStep()}
      {currentStep === STEPS.PROCESSING && renderProcessing()}
      {currentStep === STEPS.DASHBOARD && renderDashboard()}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#040d0a' },
  background: { ...StyleSheet.absoluteFillObject },
  orb: { position: 'absolute', borderRadius: 1000 },
  orb1: { width: width * 1.5, height: width * 1.5, backgroundColor: '#5da38b', top: -width * 0.5, right: -width * 0.5 },
  orb2: { width: width * 1.8, height: width * 1.8, backgroundColor: '#1a3a30', bottom: -width * 0.8, left: -width * 0.6 },

  content: { flex: 1, paddingHorizontal: 40, justifyContent: 'space-between', paddingTop: height * 0.08, paddingBottom: 60 },
  topSection: { alignItems: 'flex-start' },
  logoRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  appName: { fontSize: 13, fontFamily: 'Outfit_600SemiBold', color: '#5da38b', letterSpacing: 5 },
  middleSection: { marginTop: -40 },
  quote: { fontSize: 22, fontFamily: 'CormorantGaramond_600SemiBold_Italic', color: '#8da39c', marginBottom: 20, lineHeight: 28 },
  headline: { fontSize: 54, fontFamily: 'CormorantGaramond_700Bold', color: '#f0f4f2', lineHeight: 58, letterSpacing: -1.5 },
  divider: { width: 32, height: 1, backgroundColor: '#5da38b', marginVertical: 28, opacity: 0.6 },
  subtext: { fontSize: 18, fontFamily: 'Outfit_300Light', color: '#b0beb8', lineHeight: 28 },

  bottomSection: { width: '100%' },
  mainButton: { width: '100%', height: 70, borderRadius: 20, overflow: 'hidden', borderWidth: 1, borderColor: 'rgba(93, 163, 139, 0.15)' },
  buttonGradient: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 12 },
  buttonText: { color: '#f0f4f2', fontSize: 18, fontFamily: 'Outfit_600SemiBold', letterSpacing: 0.5 },
  secondaryButton: { marginTop: 28, alignItems: 'center' },
  secondaryButtonText: { color: '#83968e', fontSize: 16, fontFamily: 'Outfit_400Regular' },
  signInText: { color: '#5da38b', fontFamily: 'Outfit_600SemiBold' },

  progressBarContainer: { position: 'absolute', top: 60, left: 40, right: 40, height: 2, backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: 1 },
  progressBar: { height: '100%', backgroundColor: '#5da38b', borderRadius: 1 },

  onboardingContainer: { flex: 1 },
  onboardingContent: { flex: 1, paddingHorizontal: 40, paddingTop: height * 0.08 },
  aestheticBackButton: { width: 44, height: 44, marginLeft: -10, marginBottom: 24 },
  backButtonInner: { width: 44, height: 44, borderRadius: 22, backgroundColor: 'rgba(255,255,255,0.03)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)', justifyContent: 'center', alignItems: 'center' },
  stepHeader: { marginBottom: 30 },
  stepTitle: { fontSize: 36, fontFamily: 'CormorantGaramond_700Bold', color: '#f0f4f2', marginTop: 10 },
  stepSubtitle: { fontSize: 17, fontFamily: 'Outfit_300Light', color: '#8da39c', marginTop: 12, lineHeight: 24 },
  inputWrapper: { width: '100%', marginTop: 20 },
  textInput: { fontSize: 32, fontFamily: 'Outfit_400Regular', color: '#ffffff', paddingVertical: 12, height: 70 },
  inputUnderline: { width: '100%', height: 1, backgroundColor: 'rgba(93, 163, 139, 0.3)' },
  continueButton: { flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start', marginTop: 35, gap: 10, paddingVertical: 12 },
  continueText: { fontSize: 20, fontFamily: 'Outfit_500Medium', color: '#fff' },
  buttonDisabled: { opacity: 0.3 },

  agePickerWrapper: { height: 160, justifyContent: 'center', marginTop: 30 },
  ageListPadding: { paddingHorizontal: (width - 80 - ITEM_SIZE) / 2 },
  ageItemContainer: { width: ITEM_SIZE, height: 100, justifyContent: 'center', alignItems: 'center' },
  ageItem: { width: '100%', height: '100%', justifyContent: 'center', alignItems: 'center' },
  ageTextSelected: { fontSize: 42, fontFamily: 'Outfit_600SemiBold', color: '#fff' },
  ageCenterIndicator: { position: 'absolute', width: 40, height: 2, alignSelf: 'center', backgroundColor: '#5da38b', bottom: 10 },

  goalsWrapper: { gap: 10, marginTop: 5 },
  goalCard: { width: '100%', height: 58, borderRadius: 16, backgroundColor: 'rgba(255,255,255,0.02)', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' },
  goalSelected: { borderColor: 'rgba(93, 163, 139, 0.5)', backgroundColor: 'rgba(93, 163, 139, 0.05)' },
  goalText: { fontSize: 17, fontFamily: 'Outfit_400Regular', color: '#8da39c' },
  goalTextSelected: { color: '#f0f4f2', fontFamily: 'Outfit_600SemiBold' },
  checkbox: { width: 22, height: 22, borderRadius: 6, borderWidth: 1.5, borderColor: 'rgba(255,255,255,0.1)', justifyContent: 'center', alignItems: 'center' },
  checkboxActive: { backgroundColor: '#5da38b', borderColor: '#5da38b' },

  durationWrapper: { gap: 12, marginTop: 5 },
  durationCard: { width: '100%', height: 75, borderRadius: 20, backgroundColor: 'rgba(255,255,255,0.02)', flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)' },
  durationSelected: { borderColor: 'rgba(93, 163, 139, 0.5)', backgroundColor: 'rgba(93, 163, 139, 0.05)' },
  durationIconBox: { width: 48, height: 48, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
  durationTextBody: { flex: 1, marginLeft: 16 },
  durationLabelRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  durationLabel: { fontSize: 18, fontFamily: 'Outfit_600SemiBold', color: '#f0f4f2' },
  durationLabelSelected: { color: '#7edec1' },
  durationEmoji: { fontSize: 16 },
  durationSub: { fontSize: 14, fontFamily: 'Outfit_300Light', color: '#c0cfc9', marginTop: 2 },

  // CONSTELLATION SYNTHESIS
  synthesisContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  constellation: { width: width, height: height * 0.6, justifyContent: 'center', alignItems: 'center' },
  neuralPoint: { position: 'absolute', width: 8, height: 8, borderRadius: 4, backgroundColor: '#7edec1', shadowColor: '#7edec1', shadowOpacity: 1, shadowRadius: 10, elevation: 10 },
  synthesisTextSection: { alignItems: 'center' },
  synthesisTitle: { fontSize: 32, fontFamily: 'CormorantGaramond_700Bold', color: '#ffffff', textAlign: 'center' },
  synthesisSubtitle: { fontSize: 16, fontFamily: 'Outfit_300Light', color: '#8da39c', marginTop: 10, textAlign: 'center' },

  dashboardMain: { flex: 1 },
  dashboardScroll: { paddingHorizontal: 24, paddingTop: 60, paddingBottom: 110 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 35 },
  greetingHeader: { fontSize: 16, fontFamily: 'Outfit_400Regular', color: '#8da39c' },
  userNameHeader: { fontSize: 28, fontFamily: 'CormorantGaramond_700Bold', color: '#ffffff' },
  headerIcons: { flexDirection: 'row' },
  iconCircle: { width: 46, height: 46, borderRadius: 23, backgroundColor: 'rgba(255,255,255,0.08)', justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: 'rgba(255,255,255,0.15)' },
  workoutCard: { width: '100%', borderRadius: 32, overflow: 'hidden', marginBottom: 32 },
  workoutGradient: { padding: 28 },
  workoutHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 },
  workoutTitle: { fontSize: 28, fontFamily: 'CormorantGaramond_700Bold', color: '#ffffff' },
  workoutProgressText: { fontSize: 15, fontFamily: 'Outfit_400Regular', color: '#c0cfc9' },
  workoutTimerBox: { flexDirection: 'row', alignItems: 'center', backgroundColor: 'rgba(126, 222, 193, 0.15)', paddingHorizontal: 10, paddingVertical: 6, borderRadius: 10, gap: 6 },
  workoutTimerText: { fontSize: 14, fontFamily: 'Outfit_600SemiBold', color: '#7edec1' },
  workoutBarBg: { width: '100%', height: 6, backgroundColor: 'rgba(255,255,255,0.08)', borderRadius: 3, marginBottom: 28 },
  workoutBarFill: { height: '100%', backgroundColor: '#7edec1', borderRadius: 3 },
  drillsList: { gap: 18, marginBottom: 32 },
  drillRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  drillInfo: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  drillIconBox: { width: 36, height: 36, borderRadius: 10, justifyContent: 'center', alignItems: 'center' },
  drillName: { fontSize: 17, fontFamily: 'Outfit_500Medium', color: '#ffffff' },
  drillTime: { fontSize: 15, fontFamily: 'Outfit_400Regular', color: '#c0cfc9' },
  startWorkoutBtn: { width: '100%', height: 64, borderRadius: 20, overflow: 'hidden' },
  startWorkoutGrad: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 12 },
  startWorkoutText: { fontSize: 18, fontFamily: 'Outfit_600SemiBold', color: '#081c17' },

  statsSummaryRow: { flexDirection: 'row', gap: 16, marginBottom: 40 },
  summaryBox: { flex: 1, backgroundColor: 'rgba(255,255,255,0.08)', borderRadius: 24, padding: 20, flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: 'rgba(255,255,255,0.15)' },
  summaryValue: { fontSize: 24, fontFamily: 'Outfit_600SemiBold', color: '#ffffff' },
  summaryLabel: { fontSize: 13, fontFamily: 'Outfit_400Regular', color: '#c0cfc9' },

  sectionTitle: { fontSize: 24, fontFamily: 'CormorantGaramond_700Bold', color: '#ffffff', marginBottom: 20 },
  categoriesScroll: { gap: 14, paddingRight: 40, marginBottom: 35 },
  workoutCategoryCard: { width: 105, height: 125, backgroundColor: 'rgba(255,255,255,0.08)', borderRadius: 24, padding: 18, justifyContent: 'space-between', borderWidth: 1, borderColor: 'rgba(255,255,255,0.15)' },
  catIconBox: { width: 48, height: 48, borderRadius: 12, justifyContent: 'center', alignItems: 'center' },
  catName: { fontSize: 15, fontFamily: 'Outfit_500Medium', color: '#ffffff' },

  tabBarContainer: { position: 'absolute', bottom: 35, left: 24, right: 24 },
  tabBar: { height: 84, backgroundColor: 'rgba(10, 26, 21, 0.98)', borderRadius: 32, flexDirection: 'row', justifyContent: 'space-around', alignItems: 'center', borderWidth: 1, borderColor: 'rgba(255,255,255,0.2)' },
  tabItem: { alignItems: 'center', justifyContent: 'center' },
  tabDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#5da38b', marginTop: 8 }
});
