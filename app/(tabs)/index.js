import { useEffect, useState } from 'react';
import { Alert, Animated, SafeAreaView, ScrollView, StatusBar, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function App() {
  const [splashVisible, setSplashVisible] = useState(true);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isMerchant, setIsMerchant] = useState(false);
  const [targetUrl, setTargetUrl] = useState(null);
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const fadeAnim = new Animated.Value(0);

  useEffect(() => {
    setTimeout(() => {
      setSplashVisible(false);
      Animated.timing(fadeAnim, { toValue: 1, duration: 1500, useNativeDriver: true }).start();
    }, 3000); 
  }, []);

  const handleLogin = () => {
    if (email !== '' && password !== '') {
      setIsLoggedIn(true);
    } else {
      Alert.alert("AURUM ⚜️", "يرجى إدخال بيانات الدخول أو استخدم الحسابات الاجتماعية");
    }
  };

  const socialLogin = (platform) => {
    Alert.alert("AURUM ⚜️", `جاري الاتصال بـ ${platform}...`);
    setTimeout(() => setIsLoggedIn(true), 1500);
  };

  if (splashVisible) {
    return (
      <View style={styles.splashContainer}>
        <StatusBar barStyle="light-content" />
        <Text style={styles.splashLogo}>⚜️</Text>
        <Text style={styles.splashText}>AURUM MARKET</Text>
        <Text style={styles.loadingText}>PREMIUM EXPERIENCE</Text>
      </View>
    );
  }

  if (!isLoggedIn) {
    return (
      <SafeAreaView style={styles.loginContainer}>
        <ScrollView contentContainerStyle={{alignItems: 'center'}} style={{width: '100%'}}>
          <Text style={styles.headerTitle}>AURUM ⚜️</Text>
          <Text style={styles.loginSub}>مرحباً بك في عالم النخبة</Text>
          
          <TextInput 
            style={styles.input} 
            placeholder="البريد الإلكتروني" 
            placeholderTextColor="#666"
            value={email}
            onChangeText={setEmail}
          />
          <TextInput 
            style={styles.input} 
            placeholder="كلمة المرور" 
            placeholderTextColor="#666"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
          />
          
          <TouchableOpacity style={styles.loginBtn} onPress={handleLogin}>
            <Text style={styles.loginBtnText}>تسجيل الدخول</Text>
          </TouchableOpacity>

          <View style={styles.dividerRow}>
            <View style={styles.line} />
            <Text style={styles.dividerText}>أو عبر الحسابات</Text>
            <View style={styles.line} />
          </View>

          <TouchableOpacity style={[styles.socialBtn, {backgroundColor: '#fff'}]} onPress={() => socialLogin('Google')}>
            <Text style={[styles.socialText, {color: '#000'}]}>G  التسجيل بواسطة Google</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.socialBtn, {backgroundColor: '#1877F2'}]} onPress={() => socialLogin('Facebook')}>
            <Text style={styles.socialText}>f  التسجيل بواسطة Facebook</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.socialBtn, {backgroundColor: '#000', borderWidth: 1, borderColor: '#333'}]} onPress={() => socialLogin('Apple')}>
            <Text style={styles.socialText}>  التسجيل بواسطة Apple</Text>
          </TouchableOpacity>
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <Animated.View style={[styles.mainUI, { opacity: fadeAnim }]}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>AURUM ⚜️</Text>
          <Text style={styles.subHeader}>منصة النخبة للتجار والموضة</Text>
        </View>

        <ScrollView showsVerticalScrollIndicator={false} style={{ width: '100%' }}>
          <Text style={styles.sectionTitle}>تسوق في متجرنا</Text>
          <TouchableOpacity style={styles.mainCard} onPress={() => alert('جاري تجهيز معرض منتجات AURUM...')}>
            <Text style={styles.mainCardIcon}>🛍️</Text>
            <View>
              <Text style={styles.mainCardTitle}>متجر AURUM MARKET</Text>
              <Text style={styles.mainCardSub}>استكشف المنتجات الحصرية للنخبة</Text>
            </View>
          </TouchableOpacity>

          <Text style={styles.sectionTitle}>إدارة أعمالك</Text>
          <View style={styles.row}>
            {!isMerchant ? (
              <TouchableOpacity style={[styles.smallCard, {width: '100%', borderColor: '#d4af37'}]} onPress={() => {
                Alert.alert("طلب تاجر", "هل تود تحويل حسابك لتاجر VIP؟", [
                  {text: "إلغاء", style: "cancel"},
                  {text: "موافق", onPress: () => setIsMerchant(true)}
                ]);
              }}>
                <Text style={styles.icon}>💼</Text>
                <Text style={styles.cardLabel}>سجل كتاجر لتبدأ البيع</Text>
              </TouchableOpacity>
            ) : (
              <>
                <View style={[styles.smallCard, {backgroundColor: '#1a1a1a'}]}>
                  <Text style={styles.icon}>⭐</Text>
                  <Text style={styles.cardLabel}>تاجر معتمد</Text>
                </View>
                <TouchableOpacity style={styles.smallCard} onPress={() => alert('جاري فتح الكاميرا لإضافة منتجك لمتجرنا...')}>
                  <Text style={styles.icon}>➕</Text>
                  <Text style={styles.cardLabel}>إضافة منتج</Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        </ScrollView>
      </Animated.View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#050505' },
  splashContainer: { flex: 1, backgroundColor: '#000', justifyContent: 'center', alignItems: 'center' },
  splashLogo: { fontSize: 80 },
  splashText: { color: '#d4af37', fontSize: 26, fontWeight: 'bold', letterSpacing: 5, marginTop: 10 },
  loadingText: { color: '#555', fontSize: 10, marginTop: 10 },
  loginContainer: { flex: 1, backgroundColor: '#000', padding: 25 },
  headerTitle: { color: '#d4af37', fontSize: 35, fontWeight: '200', marginTop: 50, textAlign: 'center' },
  loginSub: { color: '#666', marginBottom: 40, marginTop: 10, textAlign: 'center' },
  input: { backgroundColor: '#111', width: '100%', height: 60, borderRadius: 15, paddingHorizontal: 20, color: '#fff', marginBottom: 15, borderWidth: 0.5, borderColor: '#222', textAlign: 'right' },
  loginBtn: { backgroundColor: '#d4af37', width: '100%', height: 60, borderRadius: 15, justifyContent: 'center', alignItems: 'center', marginTop: 10 },
  loginBtnText: { color: '#000', fontSize: 16, fontWeight: 'bold' },
  dividerRow: { flexDirection: 'row', alignItems: 'center', marginVertical: 30, width: '100%' },
  line: { flex: 1, height: 0.5, backgroundColor: '#333' },
  dividerText: { color: '#555', paddingHorizontal: 10, fontSize: 12 },
  socialBtn: { width: '100%', height: 55, borderRadius: 15, justifyContent: 'center', alignItems: 'center', marginBottom: 12, flexDirection: 'row' },
  socialText: { color: '#fff', fontSize: 14, fontWeight: '600' },
  mainUI: { flex: 1, paddingHorizontal: 20 },
  header: { marginTop: 40, marginBottom: 30, alignItems: 'center' },
  subHeader: { color: '#666', fontSize: 13, marginTop: 5 },
  sectionTitle: { color: '#d4af37', fontSize: 15, fontWeight: 'bold', marginVertical: 15, textAlign: 'right' },
  mainCard: { backgroundColor: '#111', borderRadius: 25, padding: 25, flexDirection: 'row-reverse', alignItems: 'center', borderRightWidth: 4, borderRightColor: '#d4af37' },
  mainCardIcon: { fontSize: 40, marginLeft: 20 },
  mainCardTitle: { color: '#fff', fontSize: 18, fontWeight: 'bold', textAlign: 'right' },
  mainCardSub: { color: '#666', fontSize: 12, textAlign: 'right' },
  row: { flexDirection: 'row-reverse', justifyContent: 'space-between' },
  smallCard: { backgroundColor: '#111', width: '48%', padding: 20, borderRadius: 20, alignItems: 'center', borderWidth: 1, borderColor: '#222' },
  icon: { fontSize: 30, marginBottom: 10 },
  cardLabel: { color: '#aaa', fontSize: 12, fontWeight: '600', textAlign: 'center' }
});