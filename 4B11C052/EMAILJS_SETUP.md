# EmailJS 設置說明

為了讓聯絡表單能夠真正發送郵件，您需要完成以下設置：

## 步驟 1: 註冊 EmailJS 帳戶
1. 前往 https://www.emailjs.com/
2. 點擊 "Sign Up" 註冊免費帳戶

## 步驟 2: 創建 Email Service
1. 登入後，進入 Dashboard
2. 點擊 "Email Services"
3. 點擊 "Add New Service"
4. 選擇您的郵件服務商（建議選擇 Gmail）
5. 連接您的 Gmail 帳戶 (qwq12399@gmail.com)
6. 記下生成的 **Service ID**

## 步驟 3: 創建 Email Template
1. 點擊 "Email Templates"
2. 點擊 "Create New Template"
3. 設置模板內容：
   - **Subject（主題）**: `來自網站聯絡表單的新訊息`
   - **Content（內容）**: 
     ```
     寄件人郵件: {{from_email}}
     
     訊息內容:
     {{message}}
     ```
4. 點擊 "Save"
5. 記下 **Template ID**

## 步驟 4: 獲取 Public Key
1. 點擊 "Account" → "General"
2. 找到 "Public Key"
3. 複製 Public Key

## 步驟 5: 更新 contact.html
打開 `contact.html` 文件，找到以下三處需要替換的地方：

1. 替換 `YOUR_PUBLIC_KEY`：
   ```javascript
   emailjs.init("YOUR_PUBLIC_KEY");
   ```
   替換為您的 EmailJS Public Key

2. 替換 `YOUR_SERVICE_ID`：
   ```javascript
   emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', templateParams)
   ```
   替換為步驟 2 獲得的 Service ID

3. 替換 `YOUR_TEMPLATE_ID`：
   ```javascript
   emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', templateParams)
   ```
   替換為步驟 3 獲得的 Template ID

## 完成後
設置完成後，當用戶提交表單時，郵件會自動發送到 qwq12399@gmail.com

## 注意事項
- EmailJS 免費版每月有發送數量限制（200 封）
- 確保您的 Gmail 帳戶已啟用應用程式密碼（如果需要）
- 建議在正式使用前先測試表單功能



