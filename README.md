# Indianas — Setup Guide (Phone-only, no computer)

Yeh ek real React Native (Expo) app hai. In steps follow karo apne phone se:

## Step 1: Accounts banao
1. https://github.com — free account banao
2. https://expo.dev — free account banao
3. Play Store se **Expo Go** app install karo (testing ke liye)
4. Play Store se **Termux** app install karo (terminal ke liye)

## Step 2: Code GitHub pe daalo
1. GitHub app/website se ek naya repository banao, naam "indianas"
2. Is zip ke andar ki saari files us repo mein upload kar do (GitHub website pe "Add file" → "Upload files" se ho jaata hai phone browser se bhi)

## Step 3: Termux mein setup
Termux khol ke ek-ek line type karo (Enter dabake):

```
pkg update -y
pkg install nodejs git -y
npm install -g eas-cli
git clone https://github.com/<aapka-username>/indianas.git
cd indianas
npm install
```

## Step 4: Live preview dekho (bina build kiye)
```
npx expo start
```
Ek QR code dikhega — Expo Go app khol ke usse scan karo, app turant phone pe chalega.

## Step 5: Real APK/AAB banao (Play Store ke liye)
```
eas login
eas build:configure
eas build -p android --profile preview
```
Yeh build EAS ke cloud servers pe hoga (computer ki zaroorat nahi). Build complete hone par link milega jahan se APK download kar sakte ho.

## Step 6: Play Store pe upload
1. https://play.google.com/console pe jao (phone browser se)
2. $25 one-time developer fee pay karo
3. "Create app" → app ka naam "Indianas" daalo
4. Build (.aab file, EAS se "app-bundle" profile use karna) upload karo
5. Screenshots, description, privacy policy daalo
6. Submit for review (1-7 din lagte hain Google approval mein)

## Important notes
- Image upload abhi sirf **URL paste karne** se hota hai — real camera/gallery upload ke liye `expo-image-picker` package add karna hoga (next step mein bata sakta hoon)
- Data abhi phone ke **local storage** mein save hota hai — agar multiple real users chahiye (jo ek dusre ke posts dekh sakein), to Firebase jaisa backend chahiye hoga
- Agar koi error aaye Termux mein, error ka screenshot/text mujhe bhejo, main fix bata dunga
