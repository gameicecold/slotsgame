// // Learn TypeScript:
// //  - https://docs.cocos.com/creator/manual/en/scripting/typescript.html
// // Learn Attribute:
// //  - https://docs.cocos.com/creator/manual/en/scripting/reference/attributes.html
// // Learn life-cycle callbacks:
// //  - https://docs.cocos.com/creator/manual/en/scripting/life-cycle-callbacks.html
// // Brazil

// import { l10n } from "db://localization-editor/l10n";
import { CONTRY_TAG } from "../Game/Common/CommonConst";
import { PublicDefine } from "../Model/PublicDefine"

// import { _decorator, log } from 'cc';
var GLOBAL_LAN = "Brazil"
// console.log(l10n.languages)

var GLOBAL_LOAD_DIR = "images"

switch (PublicDefine.M_G_LAN_COUNTRY) {
    case CONTRY_TAG.INDIA:
        GLOBAL_LAN = "India"
        // GLOBAL_LOAD_DIR = "images1"
        break;
    case CONTRY_TAG.BRAZIL:
        GLOBAL_LAN = "Brazil"
        break
    case CONTRY_TAG.INDONESIA:
        GLOBAL_LAN = "Indonesia"
        break
    default:
        break;
}

export class GlobalLanText {
    // 多语言img 下载地址 Brazil
    public static lanDownLoadUrl = "http://18.166.57.187:8001/creator382India/"
    //public static lanDownLoadUrl = "http://43.198.75.252:8001/creator382India/"
    // 动画怎么办？

    public static delayNodeArr = []
    public static getStr(key) {
        switch (GLOBAL_LAN) {
            case "India":
                // let str = GlobalLanText.IndiaStr[key] || key
                let str = GlobalLanText.EgpStr[key] || key
                // log("GlobalLanText key = "+key +" getStr = "+str)
                return str;
            case "Brazil":
                return GlobalLanText.BrazilStr[key] || key;
            case "Indonesia":
                return GlobalLanText.IndonesiaStr[key] || key;
            default:
                break;
        }
    }
    public static getLanguage() {
        return GLOBAL_LAN
    }

    public static getLoadDir() {
        return GLOBAL_LOAD_DIR;
    }

    public static getLoadRemoteSwitch() {
        // if(GLOBAL_LAN == "India" || GLOBAL_LAN == "Indonesia"){
        //     return true
        // }
        // else{
        //     return false
        // }
        return false;
    }
    private static IndiaStr = {

        gameComStr: "The game is in progress and cannot be ended.",
        public_phonelength_str: "10",
        // 暂时 改成 尼日利亚的符号
        public_coin_str: "R",
        public_coin_str1: "R",
        globalUserIten_str1: "Keep a record of your wins and losses.",
        globalUserIten_str2: "Start with a sizable bankroll.",
        globalUserIten_str3: "Play as much as possible to improve your skills.",
        globalUserIten_str4: "Establish a win goal AND Stay focused.",
        globalUserIten_str5: "Quit while you’re ahead.",
        globalUserIten_str6: "Be willing to take a risk.",
        globalUserIten_str7: "Learn to deal with losing.",

        AccountLogonLayer_str1: "You  are 18+ and agree to our",
        AccountLogonLayer_str2: "Get ",

        channelInfo_string1: "url:",
        channelInfo_string2: "key:",

        BankruptcyActLayer_str1: "You have already participated in this activity",

        LimitedTimeGiftActLayer_str1: "You have already purchased this gift pack",

        slotsMainLayer_str1: "The bet failed. Please try again later!",
        slotsMainLayer_str2: "Bet failure",
        slotsMainLayer_tip1: "A minimum of ",
        slotsMainLayer_tip2: " is needed to join the game,please recharge!",
        slotsMainLayer_tip3: "You need ",
        slotsMainLayer_tip4: " to play the game,please recharge!",
        slotsMainLayer_string1: "Free rotation: ",

        gameListLayer_str1: "Not found Game info check it!",
        gameListLayer_str2: "Waiting for the update to complete",
        gameListLayer_str3: "Game Update Faild!",

        settingLayer_string1: "Version:",

        setupLNode_string1: "Version:",

        ufousmeInfo_str1: "The NickName can't be empty.",
        ufousmeInfo_str2: "Copy Successful",
        ufousmeInfo_str3: "modify nickname sucessful.",
        ufousmeInfo_str4: "modify nickname failed",
        ufousmeInfo_string1: "Main:",
        ufousmeInfo_string2: "Hall:",
        ufousmeInfo_uiStr1: "Name",
        ufousmeInfo_uiStr2: "GameID",
        ufousmeInfo_uiStr3: "Cash",
        ufousmeInfo_uiStr4: "Phone",
        ufousmeInfo_uiStr5: "Type in a nickname",
        ufousmeInfo_uiStr6: "up to 12 characters",

        firstRecharge_string1: "Bonus",
        firstRecharge_uiStr1: "Price:₹",

        freeShare_str1: "copy successful",

        freeShare_string1: "Only need",
        freeShare_string2: "to withdraw ₹200",

        shareNode_str1: "Success to clipboard",

        hallEventCenterLayer_str1: "Minimum bonus claim:",
        hallEventCenterLayer_string1: "Recharge ",
        hallEventCenterLayer_string2: " rewards ",
        hallEventCenterLayer_string3: "Members who accumulate more than ",
        hallEventCenterLayer_string4: " bets this week can win up to Rs.",
        hallEventCenterLayer_string5: " next Monday, the more you bet the more you are rewarded!",

        hallGetCash_string1: "Avatar frame",

        mailCaIten_string1: "Sender: ",

        mailCalayer_str1: "Delete read message successfully",
        mailCalayer_str2: "No mail has been read",
        mailCalayer_uiStr: "No Mail message!",

        phoneCodeCheck_str1: "blind success",
        phoneCodeCheck_str2: "Wrong mobile phone number",//"Please enter 10 digits in phone!",
        phoneCodeCheck_str3: "username or OPT is empty",
        phoneCodeCheck_str4: "Code has been sent.",
        phoneCodeCheck_string1: "91",
        phoneCodeCheck_string2: "s",
        phoneCodeCheck_string3: "send",

        regainLayer_str1: "Please reopen the 'Daily Bonus' window to Collect Bonus",
        regainLayer_str2: "get ",
        regainLayer_str3: " succeess",
        regainLayer_string1: "your daily bonus is ready",
        regainLayer_string2: "Daily Bonus Ready in",
        regainLayer_uiStr1: "Tips",

        service_uiStr1: "If you have any questions,please contact us customer service contact time 8:00AM-9:00PMMonday to Sunday,except national holidays.",
        serviceLayerNew_str1: "copy sucessful!",

        shareCinLayer_str1: "copy successful",
        shareCinLayer_string1: "when your friend registered and 1st recharge \n₹",
        shareCinLayer_string2: " Your can get ",
        shareCinLayer_string3: " cashback",
        shareCinLayer_string4: "Earn Link:",
        shareCinLayer_uiStr1: "LIFETIME REFERRALS",
        shareCinLayer_uiStr2: "EFFECTIVE PLAYERS",
        shareCinLayer_uiStr3: "LIFETIME EARNINGS",
        shareCinLayer_uiStr4: "PERFORMANCE THIS MONTH",
        shareCinLayer_uiStr5: "New Referrals",
        shareCinLayer_uiStr6: "Referral Earnings",
        shareCinLayer_uiStr7: "Active Users",
        shareCinLayer_uiStr8: "Commission",
        shareCinLayer_uiStr9: "WITHDRAWAL BALANCE:",
        ShareCinLayer_uiStr10: "You can earn every time your friends are\nplaying.Your commission is the amount\nyour friendswins or loses in the game \nmultiplied by ",
        ShareCinLayer_uiStr11: "Commissions generated by newly registered users.\n(Update every 5 minutes)",
        ShareCinLayer_uiStr12: "Old user income:commission income of active old users this month.The more they play,the more they win.(Update every 5 minutes)",

        shareHisLayer_uiStr1: "Transaction History",
        shareHisLayer_uiStr2: "My Bonus",
        shareHisLayer_uiStr3: "Referrals",
        shareHisLayer_uiStr4: "Time",
        shareHisLayer_uiStr5: "Bonus",
        shareHisLayer_uiStr6: "Bonus Total:",
        shareHisLayer_uiStr7: "Referrals:",
        shareHisLayer_uiStr8: "betbonus:",
        shareHisLayer_uiStr9: "ID",
        shareHisLayer_uiStr10: "Name",
        shareHisLayer_uiStr11: "Status",
        shareHisLayer_uiStr12: "Today's Bonus",
        shareHisLayer_uiStr13: "Total Bonus",
        shareHisLayer_uiStr14: "Your haven't referred any friend ye!",
        shareHisLayer_uiStr15: "Friends that you have referred will show here Start referring friends to earn cahs!",
        shareHisLayer_uiStr16: "Last 7 days",
        shareHisLayer_uiStr17: "Last 7 days",
        shareHisLayer_uiStr18: "Last 14 days",
        shareHisLayer_uiStr19: "Last months",

        shareTLayer_str1: "copy successful",

        shopModifyNode_str1: "名字不能空",
        shopModifyNode_str2: "cpf不能为空",
        shopModifyNode_str3: "cpf不为11位",
        shopModifyNode_str4: "cpf不全是数字",
        shopModifyNode_str5: "信息上传成功",
        shopModifyNode_str6: "Falha na ligação da informação do CPF",

        shoonepNode_str1: "Please select the recharge amount.",
        shoonepNode_str2: "The chips has added to your account, please check!",
        shoonepNode_str3: "Your UserName can't be empty.",
        shoonepNode_str4: "Your mobile number is invalid.",
        shoonepNode_str5: "Your E-mail format invalid.",
        shoonepNode_str6: "BIND SUCCESS",
        shoonepNode_str7: "The format of the phone number or email is incorrect.",
        shoonepNode_string1: "91",
        ShoonepNode_uiStr1: "Get 1% Cash Back on your \n Losing amount",
        ShoonepNode_uiStr2: "Please fill in the correct and valid information. Using the wrong information may lead to recharge failure",
        ShoonepNode_uiStr3: "User Name",
        ShoonepNode_uiStr4: "Phone Number",
        ShoonepNode_uiStr5: "Email Address",
        ShoonepNode_uiStr6: "Input Bank User Name",
        ShoonepNode_uiStr7: "Input Phone Number",
        ShoonepNode_uiStr8: "Input Email Address",


        shopRecordItem_string1: "Succeed",
        shopRecordItem_string2: "Failed",
        shopRecordItem_string3: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
        shopRecordItem_string4: "PM",
        shopRecordItem_string5: "AM",
        shopRecordItem_string6: "Inpay",
        shopRecordItem_string7: "PayU",
        shopRecordItem_string8: "UPI",
        shopRecordItem_string9: "PayTm",
        shopRecordItem_uiStr1: "Recharge Amount",
        shopRecordItem_uiStr2: "Recharge ID",

        shopRecordOrderLayer_string1: "(ID ",

        signDailyAwardItem_string1: "DAYS",

        signInLayer_str1: "Next collection time is after ",
        signInLayer_str2: "Weekly activity not activated",
        signInLayer_uiStr1: "Next Coins in:",
        signInLayer_uiStr2: "Bind your mobile number,get ₹",
        signInLayer_uiStr3: "and join the 7-DAY check-in jackpot",
        signInLayer_uiStr4: "Recharge any amount to unlock",
        signInLayer_uiStr5: "check-in rewards!",
        signInLayer_uiStr6: "After activating the weekly card, ",
        signInLayer_uiStr7: "you can receive rewards.",

        turntableLayer_str1: "The number of times used up today, please come back tomorrow.",
        turntableLayer_str2: "get information failed!",
        turntableLayer_str3: "The chips has added to your account, please check!",
        turntableLayer_tip1: "Recharge ",
        turntableLayer_tip2: ",You can get a spin for free",

        verificationLayer_str1: "Your mobile number is invalid",
        verificationLayer_str2: "OTP code sent successfully.",
        verificationLayer_str3: "please enter otp code",
        verificationLayer_str4: "The account infomation save successful!",
        verificationLayer_str5: "save account infomation failed!",
        verificationLayer_str6: "The UPI Account binding successfully",
        verificationLayer_str7: "save upi account failed!",
        verificationLayer_string1: "send",

        vperLlayer_string: "you need recharge ",

        withBack_str1: "The times of withdrawals today has reached the upper limit, please come back tomorrow.",
        WithBack_str2: "A withdrawal request failed!!",
        WithBack_str3: "Please select the withdrawal amount.",
        WithBack_str4: "The withdrawal amount cannot exceed 10,000",
        WithBack_str5: "please bind the withdrawal upi account information",
        WithBack_str6: "Please fill in Account Number",
        WithBack_str7: "The IFSC code contains spaces",
        WithBack_str8: "Please enter 11 digits in IFSC",
        WithBack_str9: "The IFSC is invalid, top 4s should be upper letters,the 5th should be zero",
        WithBack_str10: "Please fill in all the necessary blanks.",
        WithBack_str11: "Must be number in account",
        WithBack_str12: "The Mobile phone number contains spaces",
        WithBack_str13: "The Mobile Number is invalid",
        WithBack_str14: "The Name can't be less than 5 characters",
        WithBack_str15: "The Name only contain letters",
        WithBack_str16: "error email",
        WithBack_str17: "The minimum withdrawal amount is ",
        WithBack_str18: "Congratulations on winning a lot of bonuses. Go withdraw now",

        WithBack_uiStr1: "Total Balance:",
        WithBack_uiStr2: "Remaining Value:",
        WithBack_uiStr3: "No bank card account:",
        WithBack_uiStr4: "Please select withdraw amount:",
        WithBack_uiStr5: "Withdraw Via My Account",
        WithBack_uiStr6: "1.We can withdraw only the winnings amount. \n2.The expected time of receiptis within 48 hours,please refer to the bank.",
        WithBack_uiStr7: "1.The minimum/mamum amount which you can withdraw every time \nis 100/10,000.\n2.The amount which you can withdraw is decided by al amount you \nhavewn(other player's boot amount and the amount which theyput inte the \n3. 3%-5% of the withdraw amount wil be deducted as payment gateway fee. \n4.We will deal with withdraw requests from 9 AM to 6 PM.every Monday \nto Friday,except holidays. \n5.You can probably receive the amount in 2-48 hours.",
        WithBack_uiStr8: "Time",
        WithBack_uiStr9: "Bank Account",
        WithBack_uiStr10: "Amount",
        WithBack_uiStr11: "Status",
        WithBack_uiStr12: "Total Amount:",
        WithBack_uiStr13: "Note:Only Hold 20 records up to 90 days",

        WithBack_uiStr14: "Withdrawable:",

        WithBackDetails_str1: "The Account Number is invalid.",
        WithBackDetails_str2: "The User Name can't be empty.",
        WithBackDetails_str3: "The PAN NO format is incorrect",
        WithBackDetails_str4: "The IFSC code is invalid",
        WithBackDetails_str5: "The Email can't be empty.",
        WithBackDetails_str6: "Please provide the correct Email address.",
        WithBackDetails_str7: "Please enter otp code.",
        WithBackDetails_str8: "OTP code bit error",
        withBackDetails_string1: "OTP",
        withBackDetails_uiStr1: "Account Type:",
        withBackDetails_uiStr2: "Bank Card",
        withBackDetails_uiStr3: "Name",
        withBackDetails_uiStr4: "Email",
        withBackDetails_uiStr5: "PAN NO",
        withBackDetails_uiStr6: "IFSC Code",
        withBackDetails_uiStr7: "AccountNumber",
        withBackDetails_uiStr8: "example:123456@gmail.com",
        withBackDetails_uiStr9: "example:ABCDE1234D",
        withBackDetails_uiStr10: "example:ABCD0123456",
        withBackDetails_uiStr11: "Tip:Please make sure your AccountNumber is correct,we do not take any responsibilty caused by incorrect input",
        withBackDetails_uiStr12: "Enter Your Name",
        withBackDetails_uiStr13: "Enter Your Email",
        withBackDetails_uiStr14: "Enter Your PAN No",
        withBackDetails_uiStr15: "Enter Your IFSC Code",
        withBackDetails_uiStr16: "Enter Your Bank Account",
        withBackDetails_uiStr17: "Enter Your Name",


        WithBackDetails_Brazil_str1: "pix conta is invalid.",
        WithBackDetails_Brazil_str2: "pix name is invalid.",
        WithBackDetails_Brazil_str3: "cpf is invalid.",
        WithBackDetails_Brazil_str4: "PIX conta input type error",
        WithBackDetails_Brazil_str5: "PIX conta input length error",
        WithBackDetails_Brazil_str6: "PIX name input length error",
        WithBackDetails_Brazil_str7: "CPF input length error",
        WithBackDetails_Brazil_str8: "CPF input type error",
        WithBackDetails_Brazil_str9: "Email format error",
        withBackDetails_Brazil_uiStr1: "PlX Type:",
        withBackDetails_Brazil_uiStr2: "PIX conta:",
        withBackDetails_Brazil_uiStr3: "PIX nome:",
        withBackDetails_Brazil_uiStr4: "CPF:",
        withBackDetails_Brazil_uiStr5: "PHONE",
        withBackDetails_Brazil_uiStr6: "EMAIL",
        withBackDetails_Brazil_uiStr7: "Enter a valid PiX account",
        withBackDetails_Brazil_uiStr8: "Please enter your PiX holder",
        withBackDetails_Brazil_uiStr9: "Enter an 11-digit CPF",
        withBackDetails_Brazil_uiStr10: "CPF",

        WithBackDetails_Indonesia_str1: "The card number cannot be empty.",
        WithBackDetails_Indonesia_str2: "User name is required.",
        WithBackDetails_Indonesia_str3: "Email is required.",
        WithBackDetails_Indonesia_str4: "Incorrect email format.",
        WithBackDetails_Indonesia_str5: "Incorrect card number input format.",
        WithBackDetails_Indonesia_str6: "Incorrect card number length.",
        WithBackDetails_Indonesia_str7: "Username length is incorrect",
        WithBackDetails_Indonesia_str8: "Incorrect email length",
        withBackDetails_Indonesia_uiStr1: "CPF",
        withBackDetails_Indonesia_uiStr2: "phone",
        withBackDetails_Indonesia_uiStr3: "email",

        WithdrawLayer_str1: "Please fiill in all the necessary blanks.",
        WithdrawLayer_str2: "Please enter 11 digits in ifsc",
        WithdrawLayer_str3: "The withdraw amount need to be between 100 - 20000",
        WithdrawLayer_str4: "Your current balance is insufficient.Extraction failed!",
        WithdrawLayer_str5: "Must be number in account",
        WithdrawLayer_str6: "success",
        WithdrawLayer_str7: "The name is less than 50 characters or cannot contain numbers",
        WithdrawLayer_str8: "network error,try it again",

        withdrawtip_string1: "Withdrawal Amount  +  Handing fee ",
        withdrawtip_string2: "     =  Account Deduction Amount",
        withdrawtip_string3: "  =  Account Deduction Amount",
        withdrawtip_uiStr1: "Receipt amount(large)",

        witranLa_str1: "Success",
        witranLa_str2: "amount or gameid is empty",
        witranLa_string1: "please confirm to transfer ",
        witranLa_string2: " to ID ",

        witranLaHisItem_string1: "Transaction",
        witranLaHisItem_string2: "Failed",
        witranLaHisItem_string3: "Success",

        without100Tips_tip1: "Your winnings amount has reached",

        bdphoneLayer_str1: "Your mobile number is invalid!",
        bdphoneLayer_str2: "Please enter otp code.",
        bdphoneLayer_str3: "OTP code bit error",
        bdphonelayer_str4: "Mobile phone number length is wrong",
        bdphoneLayer_string1: "s",
        bdphoneLayer_string2: "OTP",
        bdphonelayer_string3: "91",
        bdphonelayer_uiStr1: "+55 Mobile",
        bdphonelayer_uiStr2: "Input Otp",

        yhitem_tip1: "Are you sure to delete?",

        freeCashInvite_str1: "Copy Successful",
        freeCashInvite_string1: "Tip:Only need ",
        freeCashInvite_string2: "to withdraw ",
        freeCashInvite_string3: "₹",
        freeCashInvite_uiStr1: "Your Code:",
        freeCashInvite_uiStr2: "Tip:Copy your own link and share",

        freeCashInviteList_uiStr1: "Number",
        freeCashInviteList_uiStr2: "Time",
        freeCashInviteList_uiStr3: "Status",
        freeCashInviteList_uiStr4: "Bonus",
        freeCashInviteList_uiStr5: "Friends not invited yet",

        freeCashLayer_str1: "Binding your frind's share code successfully!",
        freeCashLayer_string1: "Only need ₹ ",
        freeCashLayer_string2: "to withdraw ₹200",
        freeCashLayer_string3: "input code",
        freeCashLayer_uiStr1: "Wow! You Got ",
        freeCashLayer_uiStr2: "Only inviting new device and users",
        freeCashLayer_uiStr3: "login with account binding your code",
        freeCashLayer_uiStr4: "is valid.",
        freeCashLayer_uiStr5: "Don't prompt again",

        bandUPLayer_str1: "please input correct bankname",
        bandUPLayer_str2: "please input correct account",

        pcardLayer_str1: "please input correct name",
        pcardLayer_str2: "please input correct name pannumber",

        taskItem_str1: "Reward received",

        daily7DaysVipItem_string1: "a total of value \nat least",
        daily7DaysVipItem_string2: "get",
        daily7DaysVipItem_string3: "now",
        daily7DaysVipItem_string4: "for",
        daily7DaysVipItem_string5: "days",
        daily7DaysVipItem_string6: "mystery at",
        daily7DaysVipItem_string7: "th day",
        daily7DaysVipItem_string8: "daily bonus*",
        daily7DaysVipItem_string9: "mystery box*",

        dailySign30DaysItem_string1: "Day",

        dailySignItem_string1: "Day",

        vipDailySignItem_string1: "x",
        vipDailySignItem_string2: "day",

        VipCenterItem_uiStr1: "Monday",
        VipCenterItem_uiStr2: "1st month",

        VipCenterLayer_uiStr1: "Betting\nAmount",
        VipCenterLayer_uiStr2: "Promotion\nReward",
        VipCenterLayer_uiStr3: "Weekly\nSalary",
        VipCenterLayer_uiStr4: "Monthly\nSalary",
        VipCenterLayer_uiStr5: "Picture\nFrame",
        VipCenterLayer_uiStr6: "Availability",
        VipCenterLayer_uiStr7: "Recharge\nAmount",

        vipInfoItem_string1: "day",

        weekItem_string1: "x",
        weekItem_string2: "days\n=",


        wksinL_str1: "today has sign",

        kycFrame_str1: "delete card success",
        kycFrame_str2: "add UPI success",
        kycFrame_str3: "add pancard success",
        kycFrame_str4: "add bank success",

        shareFrame_str1: "bind successful!",
        shareFrame_str2: "The user was not found",
        shareFrame_str3: "The sharing code was not found",
        shareFrame_str4: "The user has bound the sharing code",
        shareFrame_str5: "can not use share code on yourself",
        shareFrame_str6: "bind successful!",

        rummyContent_str1: " has won the game! \n Arrange your cards for lowest points and confirm",

        rummyGameSocketanger_str1: "operation failure",

        rummyOperation_tip1: "Are you sure you want to drop from the game?",
        rummyOperation_tip2: "This will end your game! \nAre you sure you want to Show?",

        rummyGameOver_string1: "Wait For Next Game",
        rummyGameOver_string2: "Next game starts in ",

        rummyRectanglePoker_tip1: "This will end your game! \nAre you sure you want to Show?",

        rummyPlayerItem_string1: "lose at ",
        rummyPlayerItem_string2: "Unknown",

        threeMadnessMenu_str1: "Chips are not enough to pay tips",

        baseFrame_str1: "connected failed, please try again",
        baseFrame_str2: "Your network is abnormal, reconnecting!",

        accountLayer_str1: "Wrong mobile phone number",//"Please enter 10 digits in phone!",
        accountLayer_str2: "Please agree to the user agreement below",
        accountLayer_str3: "Please fill your phone number and verfication code!",
        accountLayer_str4: "Can only contain numbers",
        accountLayer_str5: "Get msg err",
        accountLayer_str6: "SMS verification code error",
        accountLayer_str7: "Code has been sent.",
        accountLayer_string1: "send",
        accountLayer_string2: "91",
        accountLayer_string3: "s",
        accountLayer_uiStr1: "+91",
        accountLayer_uiStr2: "Enter Mobile Number",
        accountLayer_uiStr3: "Enter OTP",

        logonLayer_str1: "Your network is abnormal, reconnecting!",
        logonLayer_str2: "Get msg err",
        logonLayer_str3: "Please agree to the user agreement below",
        logonLayer_str4: "You have entered the test server.",
        logonLayer_str5: "Get Game Data Faild!",
        logonLayer_tip1: "Update Failed",
        logonLayer_tip2: "New version detected, update now?",
        logonLayer_tip3: "Get Game Data Faild!",
        logonLayer_string1: "version:",

        multiPlatform_str1: "Picture saved!",
        multiPlatform_str2: "Login Failure",

        chatWindow_str1: "You speak too fast, take a break!",

        bankFrame_tip1: "Successful operation!",

        gameFrameEngine_str1: "other error",
        gameFrameEngine_str2: "not found my info",
        gameFrameEngine_str3: "Your score is lower than the minimum requirement of the current game room",

        roomTop_str1: "ID:",

        modifyFrame_str1: "Nickname modified!",
        modifyFrame_str2: "switch successful!",

        httpMgr_str1: "Code has been sent.",
        httpMgr_str2: "modify nickname sucessful.",
        httpMgr_str3: "modify nickname failed",
        httpMgr_str4: "modify head portrait failed",
        httpMgr_str5: "Http response error",
        httpMgr_str6: "network error",
        httpMgr_str7: "network error,try it again",
        httpMgr_str8: "SMS verification code error",
        httpMgr_str9: "Code has been sent.",
        httpMgr_str10: "success",
        httpMgr_str11: "91",
        httpMgr_tip1: "The network connection failed. Please check and reconnect",

        headTipWindow_string1: "ID:",

        hallRoomItem_string1: " POINT GAME",
        hallRoomItem_string2: "Infinite",

        wksignItem_string1: "DAY",

        csaddCashLayer_string1: "You have",
        csaddCashLayer_string2: "s to recharge.",

        gameAddCashCD_string1: "is recharging,please wait for him",

        hotUpdateLayer_string1: "start download",
        hotUpdateLayer_string2: "update:",
        hotUpdateLayer_string3: "No local manifest file found, hot update skipped",
        hotUpdateLayer_string4: "Fail to download manifest file, hot update skipped",
        hotUpdateLayer_string5: "Already up to date with the latest remote version",
        hotUpdateLayer_string6: "New version found, please try to update",
        hotUpdateLayer_string7: "Update failed. ",
        hotUpdateLayer_string8: "Asset update error: ",
        hotUpdateLayer_string9: 'Update ERROR_DECOMPRESS. ',
        loadingLayer_string1: "Loading...",
        loadingLayer_string2: "version:",
        before_placing_bet_first_1: "Before placing bets in the game ,\nyou need to make a deposit first.",


        systenWindow_str1: "The game is not over, the chips you have bet will not be refundable, are you sure to leave?",
        systenWindow_str2: "Are you sure you want to leave the room?",

        vipNewStr:"Upgrade to VIP to receive cash rewards!",
        vipNewStr1:"No withdrawal limit",
        recordTStr1:"Time",
        recordTStr2:"Bank Account",
        recordTStr3:"Amount",
        recordTStr4:"Status",
        recordTStr5:"Note:Only Hold 20 records up to 90 days",
        // vipNewStr2:
        // get : "Get ₹",
    }
    //巴西
    private static BrazilStr = {

        gameComStr: "O jogo está em andamento e não pode ser encerrado.",

        public_phonelength_str: "11",
        public_coin_str: "R$",
        public_coin_str1: "R",
        globalUserIten_str1: "Mantenha um registro de suas vitórias e derrotas.",
        globalUserIten_str2: "Comece com um saldo considerável.",
        globalUserIten_str3: "Jogue o máximo possível para melhorar suas habilidades.",
        globalUserIten_str4: "Estabeleça uma meta de vitória E mantenha o foco.",
        globalUserIten_str5: "Desista enquanto você está ganhando.",
        globalUserIten_str6: "Esteja disposto a correr um risco.",
        globalUserIten_str7: "Aprenda a lidar com a perda.",

        AccountLogonLayer_str1: "Você tem mais de 18 anos e \n concorda com nossos",
        AccountLogonLayer_str2: "Pegar ",

        channelInfo_string1: "url:",
        channelInfo_string2: "chave:",

        BankruptcyActLayer_str1: "Você já participou nesta atividade",

        LimitedTimeGiftActLayer_str1: "Você já comprou este pacote de presente",

        slotsMainLayer_str1: "A aposta falhou. Por favor, tente novamente mais tarde!",
        slotsMainLayer_str2: "Falha na aposta",
        slotsMainLayer_tip1: "Um mínimo de ",
        slotsMainLayer_tip2: " é necessário para entrar no jogo, recarregue!",
        slotsMainLayer_tip3: "Você precisa ",
        slotsMainLayer_tip4: " para jogar, recarregue!",
        slotsMainLayer_string1: "Rotação livre: ",

        gameListLayer_str1: "Não encontrado Informações do jogo, verifique!",
        gameListLayer_str2: "Aguardando a conclusão da atualização",
        gameListLayer_str3: "Falha na atualização do jogo!",

        settingLayer_string1: "Versão:",

        setupLNode_string1: "Versão:",

        ufousmeInfo_str1: "O NickName não pode estar vazio.",
        ufousmeInfo_str2: "Cópia bem-sucedida",
        ufousmeInfo_str3: "modificação do apelido com sucesso.",
        ufousmeInfo_str4: "falha na modificação do apelido",
        ufousmeInfo_string1: "Principal:",
        ufousmeInfo_string2: "Salão:",
        ufousmeInfo_uiStr1: "Nome",
        ufousmeInfo_uiStr2: "ID do jogo",
        ufousmeInfo_uiStr3: "Dinheiro",
        ufousmeInfo_uiStr4: "Telefone",
        ufousmeInfo_uiStr5: "Digite um apelido",
        ufousmeInfo_uiStr6: "até 12 caracteres",

        firstRecharge_string1: "Bônus",
        firstRecharge_uiStr1: "Price:R$",

        freeShare_str1: "Cópia bem-sucedida",

        freeShare_string1: "Só precisa",
        freeShare_string2: "retirar R$200",

        shareNode_str1: "Sucesso na área de transferência",

        hallEventCenterLayer_str1: "Solicitação mínima de bônus:",
        hallEventCenterLayer_string1: "Recarrega ",
        hallEventCenterLayer_string2: " recompensas ",
        hallEventCenterLayer_string3: "Os associados que acumulam mais de ",
        hallEventCenterLayer_string4: " as apostas esta semana podem ganhar até Rs.",
        hallEventCenterLayer_string5: " na próxima segunda-feira, quanto mais você apostar, mais será recompensado!",

        hallGetCash_string1: "Quadro de avatar",

        mailCaIten_string1: "Remetente: ",

        mailCalayer_str1: "Excluir mensagem lida com sucesso",
        mailCalayer_str2: "Nenhum e-mail foi lido",
        mailCalayer_uiStr: "Nenhuma mensagem de correio!",

        phoneCodeCheck_str1: "sucesso cego",
        phoneCodeCheck_str2: "Número de celular errado",//"Por favor insira 11 dígitos no telefone!",
        phoneCodeCheck_str3: "nome de usuário ou OPT está vazio",
        phoneCodeCheck_str4: "O código foi enviado.",
        phoneCodeCheck_string1: "55",
        phoneCodeCheck_string2: "é",
        phoneCodeCheck_string3: "enviar",

        regainLayer_str1: "Por favor, reabra a janela 'Bônus Diário' para coletar bônus",
        regainLayer_str2: "pegar ",
        regainLayer_str3: " sucesso",
        regainLayer_string1: "seu bônus diário está pronto",
        regainLayer_string2: "Bônus diário pronto em",
        regainLayer_uiStr1: "Pontas",

        serviceLayerNew_str1: "cópia com sucesso!",

        service_uiStr1: "Se tiver alguma dúvida, entre em contato com a nossa equipe de suporte. Estamos disponíveis 24 horas por dia para ajudá-lo.",

        shareCinLayer_str1: "cópia com sucesso",
        shareCinLayer_string1: "quando seu amigo se cadastrou e 1ª recarga \n$",
        shareCinLayer_string2: " Você pode conseguir ",
        shareCinLayer_string3: " dinheiro de volta",
        shareCinLayer_string4: "Ganhe link:",

        shareCinLayer_uiStr1: "REFERÊNCIAS PARA A VIDA",
        shareCinLayer_uiStr2: "JOGADORES EFICAZES",
        shareCinLayer_uiStr3: "GANHOS PARA A VIDA",
        shareCinLayer_uiStr4: "DESEMPENHO ESTE MÊS",
        shareCinLayer_uiStr5: "Novas \nreferências",
        shareCinLayer_uiStr6: "Ganhos por \nindicação",
        shareCinLayer_uiStr7: "Usuários ativos",
        shareCinLayer_uiStr8: "Comissão",
        shareCinLayer_uiStr9: "SALDO DE RETIRADA:",
        ShareCinLayer_uiStr10: "Você pode ganhar sempre que seus amigos \nestiverem jogando. Sua comissão é o valor \nque seus amigos ganham ou perdem no jogo \nmultiplicado por ",
        ShareCinLayer_uiStr11: "Comissões geradas por usuários recém-registrados. \n(Atualização a cada 5 minutos)",
        ShareCinLayer_uiStr12: "Renda de usuários antigos:receita de comissões de usuários antigos ativos neste mês. Quanto mais eles jogam, mais ganham. (Atualização a cada 5 minutos)",

        shareHisLayer_uiStr1: "Histórico de transações",
        shareHisLayer_uiStr2: "Meu bônus",
        shareHisLayer_uiStr3: "Referências",
        shareHisLayer_uiStr4: "Tempo",
        shareHisLayer_uiStr5: "Bônus",
        shareHisLayer_uiStr6: "Total de bônus:",
        shareHisLayer_uiStr7: "Referências:",
        shareHisLayer_uiStr8: "bônus de\naposta:",
        shareHisLayer_uiStr9: "EU IA",
        shareHisLayer_uiStr10: "Nome",
        shareHisLayer_uiStr11: "Status",
        shareHisLayer_uiStr12: "Bônus de hoje",
        shareHisLayer_uiStr13: "Bônus total",
        shareHisLayer_uiStr14: "Você não indicou nenhum amigo!",
        shareHisLayer_uiStr15: "Os amigos que você indicou serão exibidos aqui Comece a indicar amigos para ganhar dinheiro!",
        shareHisLayer_uiStr16: "Últimos 7 dias",
        shareHisLayer_uiStr17: "Últimos 7 dias",
        shareHisLayer_uiStr18: "Últimos 14 dias",
        shareHisLayer_uiStr19: "Últimos meses",

        shareTLayer_str1: "cópia com sucesso",

        shopModifyNode_str1: "Seu nome de usuário não pode estar vazio.",
        shopModifyNode_str2: "O CPF não pode estar vazio",
        shopModifyNode_str3: "O comprimento do CPF não é 11",
        shopModifyNode_str4: "CPF só pode ser um número",
        shopModifyNode_str5: "A informação foi enviada com sucesso",
        shopModifyNode_str6: "Falha na ligação da informação do CPF",

        shoonepNode_str1: "Selecione o valor da recarga.",
        shoonepNode_str2: "As fichas foram adicionadas à sua conta, verifique!",


        shoonepNode_str3: "Seu nome de usuário não pode estar vazio.",
        shoonepNode_str4: "Seu número de celular é inválido.",
        shoonepNode_str5: "Seu formato de e-mail é inválido.",
        shoonepNode_str6: "LIGUE O SUCESSO",
        shoonepNode_str7: "O formato do número de telefone ou e-mail está incorreto.",
        shoonepNode_string1: "55",

        ShoonepNode_uiStr1: "Receba 1% em dinheiro de \n volta sobre o valor perdido",
        ShoonepNode_uiStr2: "Por favor preencha as informações corretas e válidas. Usar informações erradas pode levar à falha \n na recarga",
        ShoonepNode_uiStr3: "Nome de usuário",
        ShoonepNode_uiStr4: "Número de telefone",
        ShoonepNode_uiStr5: "Endereço de email",
        ShoonepNode_uiStr6: "Nome de usuário do banco de entrada",
        ShoonepNode_uiStr7: "Insira o número de telefone",
        ShoonepNode_uiStr8: "Insira o endereço de e-mail",

        shopRecordItem_string1: "Sucesso",
        shopRecordItem_string2: "Fracassado",

        shopRecordItem_string3: ['janeiro', 'fevereiro', 'março', 'abril', 'Poderia', 'junho', 'julho', 'agosto', 'Setembro', 'Outubro', 'novembro', 'dezembro'],
        shopRecordItem_string4: "PM",
        shopRecordItem_string5: "SOU",
        shopRecordItem_string6: "Pagar",
        shopRecordItem_string7: "PagueU",
        shopRecordItem_string8: "PIX",
        shopRecordItem_string9: "PagamentoTm",
        shopRecordItem_uiStr1: "Valor de recarga",
        shopRecordItem_uiStr2: "ID de recarga",

        shopRecordOrderLayer_string1: "(EU IA ",

        signDailyAwardItem_string1: "DIAS",

        signInLayer_str1: "O próximo horário de coleta é depois ",
        signInLayer_str2: "Atividade semanal não ativada",
        signInLayer_uiStr1: "Próximas \n moedas em:",
        signInLayer_uiStr2: "Vincule seu número de celular e ganhe R$",
        signInLayer_uiStr3: "e junte-se ao jackpot de check-in de 7 DIAS",
        signInLayer_uiStr4: "Recarregue qualquer valor e desbloqueie",
        signInLayer_uiStr5: "recompensas de check-in!",
        signInLayer_uiStr6: "Após ativar o cartão semanal,",
        signInLayer_uiStr7: "você pode receber recompensas.",

        turntableLayer_str1: "O número de vezes usado hoje, por favor volte amanhã",
        turntableLayer_str2: "falha na obtenção de informações",
        turntableLayer_str3: "As fichas foram adicionadas à sua conta, verifique!",
        turntableLayer_tip1: "Recarregue R$ ",
        turntableLayer_tip2: ", você pode ganhar um giro grátis",

        verificationLayer_str1: "Seu número de celular é inválido",
        verificationLayer_str2: "Código OTP enviado com sucesso.",
        verificationLayer_str3: "por favor insira o código OTP",
        verificationLayer_str4: "As informações da conta foram salvas com sucesso!",
        verificationLayer_str5: "falha ao salvar as informações da conta!",
        verificationLayer_str6: "A vinculação da conta PIX foi bem-sucedida",
        verificationLayer_str7: "salvar conta pix falhou!",
        verificationLayer_string1: "enviar",

        vperLlayer_string: "você precisa recarregar ",

        withBack_str1: "O horário de saques hoje atingiu o limite máximo, volte amanhã.",
        WithBack_str2: "Uma solicitação de retirada falhou!!",
        WithBack_str3: "Selecione o valor do saque.",
        WithBack_str4: "O valor da retirada não pode exceder 20000",
        WithBack_str5: "vincule as informações da conta pix de retirada",
        WithBack_str6: "Por favor preencha o número da conta",
        WithBack_str7: "O código IFSC contém espaços",
        WithBack_str8: "Insira 11 dígitos no IFSC",
        WithBack_str9: "O IFSC é inválido, os 4 primeiros devem ser letras maiúsculas, o 5º deve ser zero",
        WithBack_str10: "Por favor preencha todos os espaços necessários.",
        WithBack_str11: "Deve ser o número da conta",
        WithBack_str12: "O número do celular contém espaços",
        WithBack_str13: "O número do celular é inválido",
        WithBack_str14: "O Nome não pode ter menos de 5 caracteres",
        WithBack_str15: "O nome contém apenas letras",
        WithBack_str16: "e-mail de erro",
        WithBack_str17: "O valor mínimo de retirada é ",
        WithBack_str18: "Parabéns, você ganhou muito dinheiro! Agora é hora de sacar!",


        WithBack_uiStr1: "Balanço total:",
        WithBack_uiStr2: "Valor restante:",
        WithBack_uiStr3: "Sem conta de cartão bancário",
        WithBack_uiStr4: "Por favor selecione o valor do saque:",
        WithBack_uiStr5: "Retirar através da minha conta",
        WithBack_uiStr6: "1.Podemos retirar apenas o valor dos ganhos. \n2.O tempo esperado de recebimento é dentro de 48 horas, consulte o banco.",
        WithBack_uiStr7: "1. O valor mínimo/mamum que você pode sacar sempre\n é 100/10.000.\n2.O valor que você pode sacar é decidido por todo o valor que você possui (o valor da inicialização de outro jogador e o valor que ele colocou no \n3. 3% -5% do valor da retirada será deduzido como taxa de gateway de pagamento. \n4.Lidaremos com solicitações de retirada das 9h às 18h, de segunda a sexta, exceto feriados. \n5.Provavelmente você poderá receber o valor em 2 a 48 horas.",
        WithBack_uiStr8: "Tempo",
        WithBack_uiStr9: "Conta bancária",
        WithBack_uiStr10: "Quantia",
        WithBack_uiStr11: "Status",
        WithBack_uiStr12: "Montante total:",
        WithBack_uiStr13: "Observação: mantenha apenas 20 registros por até 90 dias",
        WithBack_uiStr14: "Sacável:",

        WithBackDetails_str1: "O número da conta é inválido.",
        WithBackDetails_str2: "O Nome de usuário não pode ficar vazio.",
        WithBackDetails_str3: "O formato PAN NO está incorreto",
        WithBackDetails_str4: "O código IFSC é inválido",
        WithBackDetails_str5: "O Email não pode estar vazio.",
        WithBackDetails_str6: "Forneça o endereço de e-mail correto.",
        WithBackDetails_str7: "Por favor, insira o código OTP.",
        WithBackDetails_str8: "Erro de bit de código OTP",
        withBackDetails_string1: "OTP",
        withBackDetails_uiStr1: "tipo de conta:",
        withBackDetails_uiStr2: "Cartão do banco",
        withBackDetails_uiStr3: "Nome",
        withBackDetails_uiStr4: "E-mail",
        withBackDetails_uiStr5: "PAN NÃO",
        withBackDetails_uiStr6: "Código IFSC",
        withBackDetails_uiStr7: "Número de conta",
        withBackDetails_uiStr8: "exemplo:123456@gmail.com",
        withBackDetails_uiStr9: "exemplo:ABCDE1234D",
        withBackDetails_uiStr10: "exemplo:ABCD0123456",
        withBackDetails_uiStr11: "Dica: certifique-se de que seu número de conta esteja correto, não assumimos qualquer \n responsabilidade causada por entrada incorreta",
        withBackDetails_uiStr12: "Digite seu nome",
        withBackDetails_uiStr13: "Digite seu e-mail",
        withBackDetails_uiStr14: "Digite seu número PAN",
        withBackDetails_uiStr15: "Digite seu código IFSC",
        withBackDetails_uiStr16: "Insira sua conta bancária",
        withBackDetails_uiStr17: "Insira seu OTP",


        WithBackDetails_Brazil_str1: "conta pix é inválida.",
        WithBackDetails_Brazil_str2: "o nome do pix é inválido",
        WithBackDetails_Brazil_str3: "cpf é inválido.",
        WithBackDetails_Brazil_str4: "Erro de tipo de entrada de conta PIX",
        WithBackDetails_Brazil_str5: "Erro de comprimento de entrada da conta PIX",
        WithBackDetails_Brazil_str6: "Erro de comprimento de entrada do nome PIX",
        WithBackDetails_Brazil_str7: "Erro no comprimento de entrada do CPF",
        WithBackDetails_Brazil_str8: "Erro no tipo de entrada do CPF",
        WithBackDetails_Brazil_str9: "Erro no formato do e-mail",


        withBackDetails_Brazil_uiStr1: "Tipo PlX:",
        withBackDetails_Brazil_uiStr2: "PIX conta:",
        withBackDetails_Brazil_uiStr3: "PIX nome:",
        withBackDetails_Brazil_uiStr4: "CPF:",
        withBackDetails_Brazil_uiStr5: "PHONE",
        withBackDetails_Brazil_uiStr6: "EMAIL",
        withBackDetails_Brazil_uiStr7: "Insira uma conta PlX válida",
        withBackDetails_Brazil_uiStr8: "Por favor, insira seu titular de PlX",
        withBackDetails_Brazil_uiStr9: "Insira um CPF de 11 digitos",
        withBackDetails_Brazil_uiStr10: "CPF",

        WithBackDetails_Indonesia_str1: "O número do cartão não pode ficar vazio.",
        WithBackDetails_Indonesia_str2: "Nome de usuário é requerido",
        WithBackDetails_Indonesia_str3: "O e-mail é obrigatório.",
        WithBackDetails_Indonesia_str4: "Formato de e-mail incorreto.",
        WithBackDetails_Indonesia_str5: "Formato de entrada de número de cartão incorreto.",
        WithBackDetails_Indonesia_str6: "Comprimento incorreto do número do cartão.",
        WithBackDetails_Indonesia_str7: "O comprimento do nome de usuário está incorreto",
        WithBackDetails_Indonesia_str8: "Comprimento incorreto do e-mail",
        withBackDetails_Indonesia_uiStr1: "CPF",
        withBackDetails_Indonesia_uiStr2: "phone",
        withBackDetails_Indonesia_uiStr3: "email",

        WithdrawLayer_str1: "Por favor preencha todos os espaços necessários.",
        WithdrawLayer_str2: "Por favor insira 11 dígitos no ifsc",
        WithdrawLayer_str3: "O valor da retirada precisa estar entre 100 - 20000",
        WithdrawLayer_str4: "Seu saldo atual é insuficiente. Falha na extração!",
        WithdrawLayer_str5: "Deve ser o número da conta",
        WithdrawLayer_str6: "sucesso",
        WithdrawLayer_str7: "O nome tem menos de 50 caracteres ou não pode conter números",
        WithdrawLayer_str8: "erro de rede, tente novamente",

        withdrawtip_string1: "Valor de retirada + taxa de manuseio ",
        withdrawtip_string2: "     =  Valor de dedução da conta",
        withdrawtip_string3: "  =  Valor de dedução da conta",
        withdrawtip_uiStr1: "Valor do recebimento (grande)",

        witranLa_str1: "Sucesso",
        witranLa_str2: "quantidade ou gameid está vazio",
        witranLa_string1: "por favor confirme para transferir ",
        witranLa_string2: " para ID ",

        witranLaHisItem_string1: "Transação",
        witranLaHisItem_string2: "Fracassado",
        witranLaHisItem_string3: "Sucesso",

        without100Tips_tip1: "O valor dos seus ganhos atingiu",

        bdphoneLayer_str1: "Seu número de celular é inválido!",
        bdphoneLayer_str2: "Por favor, insira o código OTP.",
        bdphoneLayer_str3: "Erro de bit de código OTP",
        bdphonelayer_str4: "O comprimento do número do celular está errado",
        bdphoneLayer_string1: "é",
        bdphoneLayer_string2: "OTP",
        bdphonelayer_string3: "55",
        bdphonelayer_uiStr1: "+55 Móvel",
        bdphonelayer_uiStr2: "Entrada de operação",


        yhitem_tip1: "Você tem certeza que quer deletar?",

        freeCashInvite_str1: "Cópia bem-sucedida",
        freeCashInvite_string1: "Dica:Só precisa ",
        freeCashInvite_string2: "sacar ",
        freeCashInvite_string3: "R$",
        freeCashInvite_uiStr1: "Seu código:",
        freeCashInvite_uiStr2: "Dica: copie seu próprio link e compartilhe",

        freeCashInviteList_uiStr1: "Número",
        freeCashInviteList_uiStr2: "Tempo",
        freeCashInviteList_uiStr3: "Status",
        freeCashInviteList_uiStr4: "Bônus",
        freeCashInviteList_uiStr5: "Amigos ainda não convidados",

        freeCashLayer_str1: "Vinculando o código de compartilhamento do seu amigo com sucesso!",
        freeCashLayer_string1: "Só precisa de R$ ",
        freeCashLayer_string2: "retirar R$200",
        freeCashLayer_string3: "código de entrada",
        freeCashLayer_uiStr1: "Uau! Você tem ",
        freeCashLayer_uiStr2: "Convidando apenas novos dispositivos e",
        freeCashLayer_uiStr3: "usuários faça login com conta vinculando",
        freeCashLayer_uiStr4: "seu código é válido.",
        freeCashLayer_uiStr5: "Não pergunte novamente",

        bandUPLayer_str1: "insira o nome do banco correto",
        bandUPLayer_str2: "insira a conta correta",

        pcardLayer_str1: "por favor insira o nome correto",
        pcardLayer_str2: "insira o nome correto e o número da bandeja",

        taskItem_str1: "Recompensa recebida",

        daily7DaysVipItem_string1: "um total de valor \na pelo menos",
        daily7DaysVipItem_string2: "pegar",
        daily7DaysVipItem_string3: "agora",
        daily7DaysVipItem_string4: "para",
        daily7DaysVipItem_string5: "dias",
        daily7DaysVipItem_string6: "mistério em",
        daily7DaysVipItem_string7: "º dia",
        daily7DaysVipItem_string8: "bônus diário*",
        daily7DaysVipItem_string9: "caixa mistério*",

        dailySign30DaysItem_string1: "Dia",

        dailySignItem_string1: "Dia",

        vipDailySignItem_string1: "x",
        vipDailySignItem_string2: "dia",

        VipCenterItem_uiStr1: "Segunda-feira",
        VipCenterItem_uiStr2: "1º mês",

        VipCenterLayer_uiStr1: "Ouantia da\naposta",
        VipCenterLayer_uiStr2: "Recompensa\dpromoção",
        VipCenterLayer_uiStr3: "Salário\nsemanal",
        VipCenterLayer_uiStr4: "Salário\nmensal",
        VipCenterLayer_uiStr5: "Moldura da\nimagem",
        VipCenterLayer_uiStr6: "Disponibilidade",
        VipCenterLayer_uiStr7: "Montante\nde recarga",

        vipInfoItem_string1: "dia",

        weekItem_string1: "x",
        weekItem_string2: "dias\n=",

        wksinL_str1: "hoje tem sinal",

        kycFrame_str1: "excluir cartão com sucesso",
        kycFrame_str2: "adicionar sucesso UPI",
        kycFrame_str3: "adicionar sucesso pancard",
        kycFrame_str4: "adicionar sucesso bancário",

        shareFrame_str1: "ligação bem sucedida!",
        shareFrame_str2: "O usuário não foi encontrado",
        shareFrame_str3: "O código de compartilhamento não foi encontrado",
        shareFrame_str4: "O usuário vinculou o código de compartilhamento",
        shareFrame_str5: "não é possível usar o código de compartilhamento consigo mesmo",
        shareFrame_str6: "ligação bem sucedida!",

        rummyContent_str1: " ganhou o jogo! \n Organize seus cartões para pontos mais baixos e confirme",

        rummyGameSocketanger_str1: "falha de operação",

        rummyOperation_tip1: "Tem certeza de que deseja sair do jogo?",
        rummyOperation_tip2: "Isso encerrará seu jogo! \n Tem certeza que deseja mostrar?",

        rummyGameOver_string1: "Espere pelo próximo jogo",
        rummyGameOver_string2: "O próximo jogo começa em ",

        rummyRectanglePoker_tip1: "Isso encerrará seu jogo! \n Tem certeza que deseja mostrar?",

        rummyPlayerItem_string1: "perder em ",
        rummyPlayerItem_string2: "Desconhecido",

        threeMadnessMenu_str1: "Fichas não são suficientes para pagar gorjetas",

        baseFrame_str1: "falha na conexão, tente novamente",
        baseFrame_str2: "Sua rede está anormal, reconectando!",

        accountLayer_str1: "Número de celular errado",//"Por favor insira 11 dígitos no telefone!",
        accountLayer_str2: "Por favor, concorde com o contrato do usuário abaixo",
        accountLayer_str3: "Por favor, preencha seu número de telefone e código de verificação!",
        accountLayer_str4: "Só pode conter números",
        accountLayer_str5: "Receber mensagem errar",
        accountLayer_str6: "Erro no código de verificação por SMS",
        accountLayer_str7: "O código foi enviado.",
        accountLayer_string1: "enviar",
        accountLayer_string2: "55",
        accountLayer_string3: "é",
        accountLayer_uiStr1: "+55",
        accountLayer_uiStr2: "Digite o número do celular",
        accountLayer_uiStr3: "Digite OTP",

        logonLayer_str1: "Sua rede está anormal, reconectando!",
        logonLayer_str2: "Receber mensagem errar",
        logonLayer_str3: "Por favor, concorde com o contrato do usuário abaixo",
        logonLayer_str4: "Você entrou no servidor de teste.",
        logonLayer_str5: "Falha ao obter dados do jogo!",
        logonLayer_tip1: "Atualização falhou",
        logonLayer_tip2: "Nova versão detectada, atualize agora?",
        logonLayer_tip3: "Falha ao obter dados do jogo!",
        logonLayer_string1: "versão:",

        multiPlatform_str1: "Imagem salva! ",
        multiPlatform_str2: "Falha de login",

        chatWindow_str1: "Você fala muito rápido, faça uma pausa!",

        bankFrame_tip1: "Operação bem sucedida!",

        gameFrameEngine_str1: "outro erro",
        gameFrameEngine_str2: "não encontrei minhas informações",
        gameFrameEngine_str3: "Sua pontuação é inferior ao requisito mínimo da sala de jogos atual",

        roomTop_str1: "EU IA:",

        modifyFrame_str1: "Apelido modificado!",
        modifyFrame_str2: "mudança com sucesso!",

        httpMgr_str1: "O código foi enviado.",
        httpMgr_str2: "modificação do apelido com sucesso.",
        httpMgr_str3: "falha na modificação do apelido",
        httpMgr_str4: "falha na modificação do retrato da cabeça",
        httpMgr_str5: "Erro de resposta HTTP",
        httpMgr_str6: "erro de rede",
        httpMgr_str7: "erro de rede, tente novamente",
        httpMgr_str8: "Erro no código de verificação por SMS",
        httpMgr_str9: "O código foi enviado.",
        httpMgr_str10: "sucesso",
        httpMgr_str11: "55",
        httpMgr_tip1: "A conexão de rede falhou. Verifique e reconecte",

        //到这里
        headTipWindow_string1: "EU IA:",

        hallRoomItem_string1: " JOGO DE PONTOS",
        hallRoomItem_string2: "Infinito",

        wksignItem_string1: "DIA",

        csaddCashLayer_string1: "Você tem",
        csaddCashLayer_string2: "s para recarregar.",

        gameAddCashCD_string1: "está recarregando, por favor espere por ele",

        hotUpdateLayer_string1: "iniciar o download",
        hotUpdateLayer_string2: "atualizar:",
        hotUpdateLayer_string3: "Nenhum arquivo de manifesto local encontrado, atualização rápida ignorada",
        hotUpdateLayer_string4: "Falha ao baixar o arquivo de manifesto, atualização rápida ignorada",
        hotUpdateLayer_string5: "Já atualizado com a versão remota mais recente",
        hotUpdateLayer_string6: "Nova versão encontrada, tente atualizar",
        hotUpdateLayer_string7: "Atualização falhou. ",
        hotUpdateLayer_string8: "Erro de atualização de ativo: ",
        hotUpdateLayer_string9: 'Atualize ERROR_DECOMPRESS. ',
        loadingLayer_string1: "Carregando...",
        loadingLayer_string2: "versão:",

        before_placing_bet_first_1: "Antes de colocar apostas no jogo, \nvocê precisa fazer um depósito primeiro",

        systenWindow_str1: "O jogo não acabou, as fichas que você apostou não serão reembolsáveis, você tem certeza de sair?",
        systenWindow_str2: "Tens a certeza que queres sair do quarto?",
        shopStrText: "A página de pagamento será abertaem breve, por favor, v¡ para Pagarpor Ordem de Compra",
    }
    //印尼
    private static IndonesiaStr = {
        public_phonelength_str: "11",
        public_coin_str: "Rp",
        public_coin_str1: "P",
        globalUserIten_str1: "Catat kemenangan dan kekalahan Anda.",
        globalUserIten_str2: "Mulailah dengan bankroll yang cukup besar.",
        globalUserIten_str3: "Mainkan sebanyak mungkin untuk meningkatkan keterampilan Anda.",
        globalUserIten_str4: "Tetapkan tujuan kemenangan DAN Tetap fokus.",
        globalUserIten_str5: "Berhentilah saat Anda berada di depan.",
        globalUserIten_str6: "Bersedia mengambil risiko.",
        globalUserIten_str7: "Belajar menghadapi kekalahan.",

        AccountLogonLayer_str1: "Anda berusia 18+ dan menyetujui kami",
        AccountLogonLayer_str2: "Memberi ",//Mendapatkan 

        channelInfo_string1: "url:",
        channelInfo_string2: "kunci:",

        BankruptcyActLayer_str1: "Anda sudah berpartisipasi dalam aktivitas ini",

        LimitedTimeGiftActLayer_str1: "Anda telah membeli paket hadiah ini",

        slotsMainLayer_str1: "Taruhannya gagal.Silakan coba lagi nanti!",
        slotsMainLayer_str2: "Kegagalan taruhan",
        slotsMainLayer_tip1: "Minimal ",
        slotsMainLayer_tip2: " diperlukan untuk bergabung dengan permainan, silakan isi ulang!",
        slotsMainLayer_tip3: "Anda membutuhkan ",
        slotsMainLayer_tip4: " untuk memainkan game, harap isi ulang!",
        slotsMainLayer_string1: "Rotasi bebas: ",

        gameListLayer_str1: "Tidak ditemukan Info permainan, periksa!",
        gameListLayer_str2: "Menunggu pembaruan selesai",
        gameListLayer_str3: "Pembaruan Game Gagal!",
        //
        settingLayer_string1: "Versi:",

        setupLNode_string1: "Versi:",

        ufousmeInfo_str1: "NickName tidak bisa kosong.",
        ufousmeInfo_str2: "Salin berhasil",
        ufousmeInfo_str3: "mengubah gelaran berhasil.",
        ufousmeInfo_str4: "gagal mengubah nama panggilan",
        ufousmeInfo_string1: "Utama:",
        ufousmeInfo_string2: "Aula:",
        ufousmeInfo_uiStr1: "Nama",
        ufousmeInfo_uiStr2: "ID Game",
        ufousmeInfo_uiStr3: "Uang",
        ufousmeInfo_uiStr4: "Telepon",
        ufousmeInfo_uiStr5: "Ketikkan nama panggilan",
        ufousmeInfo_uiStr6: "hingga 12 karakter",

        firstRecharge_string1: "Bonusnya",
        firstRecharge_uiStr1: "Harga:Rp",

        freeShare_str1: "penyalinan berhasil",

        freeShare_string1: "Hanya butuh",
        freeShare_string2: "untuk menarik Rp200",

        shareNode_str1: "Sukses ke papan klip",

        hallEventCenterLayer_str1: "Klaim bonus minimal:",
        hallEventCenterLayer_string1: "Isi ulang ",
        hallEventCenterLayer_string2: " imbalan ",
        hallEventCenterLayer_string3: "Anggota yang terakumulasi lebih dari ",
        hallEventCenterLayer_string4: " Taruhan minggu ini bisa memenangkan hingga Rp.",
        hallEventCenterLayer_string5: " Senin depan, semakin banyak Anda bertaruh, semakin banyak Anda mendapatkan hadiah!",

        hallGetCash_string1: "Bingkai avatar",

        mailCaIten_string1: "Pengirim: ",
        //
        mailCalayer_str1: "Hapus pesan yang telah dibaca berhasil",
        mailCalayer_str2: "Tidak ada surat yang dibaca",
        mailCalayer_uiStr: "Tidak ada pesan Mail!",

        phoneCodeCheck_str1: "kesuksesan buta",
        phoneCodeCheck_str2: "Nomor ponsel salah",//"Please enter 10 digits in phone!",
        phoneCodeCheck_str3: "nama pengguna atau OPT kosong",
        phoneCodeCheck_str4: "Kode telah dikirim.",
        phoneCodeCheck_string1: "62",
        phoneCodeCheck_string2: "detik",
        phoneCodeCheck_string3: "mengirim",

        regainLayer_str1: "Silakan buka kembali jendela 'Bonus Harian' untuk Mengumpulkan Bonus",
        regainLayer_str2: "mendapatkan ",
        regainLayer_str3: " sukses",
        regainLayer_string1: "bonus harian Anda siap",
        regainLayer_string2: "Daily Bonus Siap masuk",
        regainLayer_uiStr1: "Tips",

        service_uiStr1: "Jika Anda memiliki pertanyaan, silakan hubungi kami waktu kontak layanan pelanggan 08:00-21:00 Senin hingga Minggu, kecuali hari libur nasional.",
        serviceLayerNew_str1: "penyalinan berhasil!",

        shareCinLayer_str1: "penyalinan berhasil!",
        shareCinLayer_string1: "ketika teman Anda mendaftar dan mengisi ulang pertama kali \nRp",
        shareCinLayer_string2: " Anda bisa mendapatkan ",

        shareCinLayer_string3: " uang kembal",
        shareCinLayer_string4: "Dapatkan Link:",
        shareCinLayer_uiStr1: "REFERENSI SEUMUR HIDUP",
        shareCinLayer_uiStr2: "PEMAIN EFEKTIF",
        shareCinLayer_uiStr3: "PENGHASILAN SEUMUR HIDUP",
        shareCinLayer_uiStr4: "KINERJA BULAN INI",
        shareCinLayer_uiStr5: "Referensi \nBaru",
        shareCinLayer_uiStr6: "Penghasilan \nReferensi",
        shareCinLayer_uiStr7: "Pengguna Aktif",
        shareCinLayer_uiStr8: "Komisi",
        shareCinLayer_uiStr9: "PENARIKAN SALDO:",

        ShareCinLayer_uiStr10: "Anda dapat memperoleh penghasilan setiap\nkali teman Anda bermain. Komisi Anda \nadalah jumlah kemenangan atau kekalahan\nteman Anda dalam permainan dikalikan",
        ShareCinLayer_uiStr11: "Komisi yang dihasilkan oleh pengguna yang baru\nmendaftar.(Perbarui setiap 5 menit)",
        ShareCinLayer_uiStr12: "Pendapatan pengguna lama:pendapatan komisi dari pengguna lama yang aktif bulan ini. Semakin banyak mereka bermain, semakin banyak mereka menang. (Perbarui setiap 5 menit)",

        shareHisLayer_uiStr1: "sejarah transaksi",
        shareHisLayer_uiStr2: "Bonus saya",
        shareHisLayer_uiStr3: "Referensi",
        shareHisLayer_uiStr4: "Waktu",
        shareHisLayer_uiStr5: "Bonusnya",
        shareHisLayer_uiStr6: "Jumlah Bonusnya:",
        shareHisLayer_uiStr7: "Referensi:",
        shareHisLayer_uiStr8: "bonus taruhan:",
        shareHisLayer_uiStr9: "ID",
        shareHisLayer_uiStr10: "Nama",
        shareHisLayer_uiStr11: "Status",
        shareHisLayer_uiStr12: "Bonus hari ini",
        shareHisLayer_uiStr13: "Jumlah \nBonusnya",
        shareHisLayer_uiStr14: "Kamu belum mereferensikan teman mana pun, kamu!",
        shareHisLayer_uiStr15: "Teman yang Anda referensikan akan ditampilkan di sini \nMulai referensikan teman untuk mendapatkan uang tunai!",
        shareHisLayer_uiStr16: "7 hari terakhir",
        shareHisLayer_uiStr17: "7 hari terakhir",
        shareHisLayer_uiStr18: "14 hari terakhir",
        shareHisLayer_uiStr19: "Bulan terakhir",

        shareTLayer_str1: "salinan berhasil",

        shopModifyNode_str1: "Seu nome de usuário não pode estar vazio.",
        shopModifyNode_str2: "O CPF não pode estar vazio",
        shopModifyNode_str3: "O comprimento do CPF não é 11",
        shopModifyNode_str4: "CPF só pode ser um número",
        shopModifyNode_str5: "A informação foi enviada com sucesso",
        shopModifyNode_str6: "Falha na ligação da informação do CPF",

        shoonepNode_str1: "Silakan pilih jumlah muatan ulang.",
        shoonepNode_str2: "Chips telah ditambah ke akunmu, tolong periksa!",
        shoonepNode_str3: "Nama Penggunamu tidak bisa kosong.",
        shoonepNode_str4: "Nomor ponselmu tidak valid.",
        shoonepNode_str5: "Format E-mail Anda tidak valid.",
        shoonepNode_str6: "MENGIKAT KESUKSESAN",
        shoonepNode_str7: "Format nomor telepon atau email salah.",
        shoonepNode_string1: "62",
        ShoonepNode_uiStr1: "Dapatkan 1% Uang Kembali \npada jumlah kehilangan Anda",

        ShoonepNode_uiStr2: "Silakan isi informasi yang benar dan valid. Menggunakan informasi yang salah mungkin \nmenyebabkan gagal memuat ulang",
        ShoonepNode_uiStr3: "Nama Pengguna",
        ShoonepNode_uiStr4: "Nomor Telepon",
        ShoonepNode_uiStr5: "Alamat Email",
        ShoonepNode_uiStr6: "Nama Pengguna Bank Input",
        ShoonepNode_uiStr7: "Nomor Telepon Masuk",
        ShoonepNode_uiStr8: "Alamat Email Input",

        shopRecordItem_string1: "Sukses",
        shopRecordItem_string2: "Gagal",
        shopRecordItem_string3: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
        shopRecordItem_string4: "PM",
        shopRecordItem_string5: "AM",
        shopRecordItem_string6: "Inpay",
        shopRecordItem_string7: "PayU",
        shopRecordItem_string8: "Wallet",
        shopRecordItem_string9: "PayTm",
        shopRecordItem_uiStr1: "Angkat ulang",
        shopRecordItem_uiStr2: "Isi ulang ID",

        shopRecordOrderLayer_string1: "(ID ",

        signDailyAwardItem_string1: "HARI",

        signInLayer_str1: "Waktu koleksi berikutnya adalah setelah ",
        signInLayer_str2: "Aktivitas minggu tidak diaktifkan",
        signInLayer_uiStr1: "Coins berikutnya masuk:",
        signInLayer_uiStr2: "Ikat nomor ponsel Anda, Rp",
        signInLayer_uiStr3: "dan bergabung dengan jackpot \n pemeriksaan 7 hari",
        signInLayer_uiStr4: "Isi ulang jumlah apapun untuk dibuka",
        signInLayer_uiStr5: "check-in hadiah!",
        signInLayer_uiStr6: "Setelah mengaktifkan kartu minggu, ",
        signInLayer_uiStr7: "Anda dapat menerima hadiah.",

        turntableLayer_str1: "Jumlah kali yang digunakan hari ini, tolong kembali besok.",
        turntableLayer_str2: "mendapatkan informasi gagal!",
        turntableLayer_str3: "Chips telah ditambah ke akunmu, tolong periksa!",
        turntableLayer_tip1: "Isi ulang Rp",
        turntableLayer_tip2: ",Anda dapat mendapatkan putaran gratis",

        verificationLayer_str1: "Nomor ponselmu tidak valid",
        verificationLayer_str2: "Kode OTP dikirim dengan sukses.",
        verificationLayer_str3: "silakan masukkan kode otp",
        verificationLayer_str4: "Informasi akun menyimpan sukses!",
        verificationLayer_str5: "gagal menyimpan informasi akun!",
        verificationLayer_str6: "Akaun UPI terikat dengan sukses",
        verificationLayer_str7: "gagal menyimpan akun upi!",
        verificationLayer_string1: "kirim",

        vperLlayer_string: "Anda perlu memuat ulang ",

        withBack_str1: "Waktu penarikan hari ini telah mencapai batas atas, silakan kembali besok.",
        WithBack_str2: "Permintaan penarikan gagal!",
        WithBack_str3: "Silakan pilih jumlah penarikan.",
        WithBack_str4: "Jumlah penarikan tidak dapat melebihi 20000000",
        WithBack_str5: "silakan ikat informasi akun penarikan upi",
        WithBack_str6: "Silakan isi Nomor Rekening",
        WithBack_str7: "Kode IFSC berisi spasi",
        WithBack_str8: "Silakan masukkan 11 digit di IFSC",
        WithBack_str9: "IFSC tidak valid, angka 4 teratas harus berupa huruf besar, angka 5 harus nol",
        WithBack_str10: "Silakan isi semua bagian yang kosong.",
        WithBack_str11: "Harus berupa nomor di akun",
        WithBack_str12: "Nomor Ponsel mengandung spasi",
        WithBack_str13: "Nomor Ponsel tidak valid",
        WithBack_str14: "Nama tidak boleh kurang dari 5 karakter",
        WithBack_str15: "Nama hanya berisi huruf",
        WithBack_str16: "email kesalahan",
        WithBack_str17: "Jumlah penarikan minimum adalah ",
        WithBack_str18: "Selamat telah memenangkan banyak bonus.",

        WithBack_uiStr1: "Jumlah Saldo:",
        WithBack_uiStr2: "Nilai Tersisa:",
        WithBack_uiStr3: "Tidak ada rekening kartu bank:",
        WithBack_uiStr4: "Silakan pilih jumlah penarikan:",
        WithBack_uiStr5: "Penarikan Melalui Akun Saya",
        WithBack_uiStr6: "1.Kami hanya dapat menarik jumlah kemenangan.\n2.Waktu penerimaan yang diharapkan adalah dalam waktu 48 jam,silakan merujuk\n   ke bank.",
        WithBack_uiStr7: "1.Jumlah minimum/mamum yang dapat Anda tarik setiap kali adalah\n 100/10.000.\n2.Jumlah yang dapat Anda tarik diputuskan dengan jumlah al yang \nAnda miliki (jumlah boot pemain lain dan jumlah yang mereka tidak dapat \n3. 3%-5% dari jumlah penarikan akan ditambah sebagai bayaran gateway. \n4.Kita akan berurusan dengan permintaan tarik dari 9 pagi hingga 6 pagi \nsetiap Senin hingga Jumat, kecuali liburan. \n5.Anda mungkin dapat menerima jumlah dalam 2-48 jam.",
        WithBack_uiStr8: "Waktu",
        WithBack_uiStr9: "Akun Bank",
        WithBack_uiStr10: "Jumlah",
        WithBack_uiStr11: "Status",
        WithBack_uiStr12: "Jumlah Jumlah:",
        WithBack_uiStr13: "Perhatian:Hanya memegang 20 catatan sampai 90 hari",

        WithBack_uiStr14: "Ditarik:",

        WithBackDetails_str1: "Nomor Akaun tidak valid.",
        WithBackDetails_str2: "Nama Pengguna tidak bisa kosong.",
        WithBackDetails_str3: "Format PAN NO tidak benar",
        WithBackDetails_str4: "Kode IFSC tidak valid",
        WithBackDetails_str5: "Email tidak bisa kosong.",
        WithBackDetails_str6: "Silakan berikan alamat surel yang benar.",
        WithBackDetails_str7: "Silakan masukkan kode otp.",
        WithBackDetails_str8: "Galat bit kode OTP",
        withBackDetails_string1: "OTP",
        withBackDetails_uiStr1: "Jenis Akaun:",
        withBackDetails_uiStr2: "Kartu Bank",
        withBackDetails_uiStr3: "Nama",
        withBackDetails_uiStr4: "Email",
        withBackDetails_uiStr5: "PAN NO",
        withBackDetails_uiStr6: "Kode IFSC",
        withBackDetails_uiStr7: "Nomor Akaun",
        withBackDetails_uiStr8: "contoh:123456@gmail.com",
        withBackDetails_uiStr9: "contoh:ABCDE1234D",
        withBackDetails_uiStr10: "contoh:ABCD0123456",
        withBackDetails_uiStr11: "Tip:Silakan pastikan nomor akun Anda benar,kami tidak mengambil tanggung jawab apapun disebabkan oleh input yang salah",
        withBackDetails_uiStr12: "Masukkan Namamu",
        withBackDetails_uiStr13: "Masukkan Email Anda",
        withBackDetails_uiStr14: "Masukkan nomor PAN Anda",
        withBackDetails_uiStr15: "Masukkan Kode IFSC Anda",
        withBackDetails_uiStr16: "Masukkan Akun Bank Anda",
        withBackDetails_uiStr17: "Masukkan Namamu",


        WithBackDetails_Brazil_str1: "konta pix tidak valid.",
        WithBackDetails_Brazil_str2: "Nama pix tidak valid.",
        WithBackDetails_Brazil_str3: "cpf tidak valid.",
        WithBackDetails_Brazil_str4: "Galat tipe input konta PIX",
        WithBackDetails_Brazil_str5: "Galat panjang masukan konta PIX",
        WithBackDetails_Brazil_str6: "Galat panjang masukan nama PIX",
        WithBackDetails_Brazil_str7: "Galat panjang input CPF",
        WithBackDetails_Brazil_str8: "Galat tipe input CPF",
        WithBackDetails_Brazil_str9: "Galat format e-mail",


        withBackDetails_Brazil_uiStr1: "Jenis PlX:",
        withBackDetails_Brazil_uiStr2: "Konta PIX:",
        withBackDetails_Brazil_uiStr3: "Nama PIX:",
        withBackDetails_Brazil_uiStr4: "CPF:",
        withBackDetails_Brazil_uiStr5: "TELEPON",
        withBackDetails_Brazil_uiStr6: "EMAIL",
        withBackDetails_Brazil_uiStr7: "Masukkan akun PiX yang valid",
        withBackDetails_Brazil_uiStr8: "Silakan masukkan pemilik PiX Anda",
        withBackDetails_Brazil_uiStr9: "Masukkan CPF 11 digit",
        withBackDetails_Brazil_uiStr10: "CPF",

        WithBackDetails_Indonesia_str1: "Nomor kartu tidak boleh kosong.",
        WithBackDetails_Indonesia_str2: "Nama pengguna wajib diisi",
        WithBackDetails_Indonesia_str3: "Email wajib diisi.",
        WithBackDetails_Indonesia_str4: "Format email salah.",
        WithBackDetails_Indonesia_str5: "Format input nomor kartu salah.",
        WithBackDetails_Indonesia_str6: "Panjang nomor kartu salah.",
        WithBackDetails_Indonesia_str7: "Panjang nama pengguna salah",
        WithBackDetails_Indonesia_str8: "Panjang email salah",
        withBackDetails_Indonesia_uiStr1: "CPF",
        withBackDetails_Indonesia_uiStr2: "phone",
        withBackDetails_Indonesia_uiStr3: "email",

        WithdrawLayer_str1: "Silakan mengisi semua kosong yang diperlukan.",
        WithdrawLayer_str2: "Silakan masukkan 11 digit dalam ifsc",
        WithdrawLayer_str3: "Jumlah tarik harus diantara 100 - 20000",
        WithdrawLayer_str4: "Kesimbangan saat ini tidak cukup. Ekstraksi gagal!",
        WithdrawLayer_str5: "Pasti ada nomor di akun",
        WithdrawLayer_str6: "sukses",
        WithdrawLayer_str7: "Namanya kurang dari 50 karakter atau tidak dapat mengandung angka",
        WithdrawLayer_str8: "kesalahan jaringan,cobalah lagi",

        withdrawtip_string1: "Jumlah Pengunduran +  Tarifnya ",
        withdrawtip_string2: "     =  Jumlah Pengurangan Akaun",
        withdrawtip_string3: "  =  Jumlah Pengurangan Akaun",
        withdrawtip_uiStr1: "Jumlah penerimaan(besar)",

        witranLa_str1: "Sukses",
        witranLa_str2: "jumlah atau gameid kosong",
        witranLa_string1: "silakan konfirmasi untuk dipindahkan ",
        witranLa_string2: " ke ID ",

        witranLaHisItem_string1: "Transaksi",
        witranLaHisItem_string2: "Gagal",
        witranLaHisItem_string3: "Sukses",

        without100Tips_tip1: "Jumlah kemenangan Anda telah mencapai",

        bdphoneLayer_str1: "Nomor ponselmu tidak valid!",
        bdphoneLayer_str2: "Silakan masukkan kode otp.",
        bdphoneLayer_str3: "Galat bit kode OTP",
        bdphonelayer_str4: "Panjang nomor ponsel salah",
        bdphoneLayer_string1: "s",
        bdphoneLayer_string2: "OTP",
        bdphonelayer_string3: "62",
        bdphonelayer_uiStr1: "+62 Mobil",
        bdphonelayer_uiStr2: "Masukan Otp",

        yhitem_tip1: "Apakah Anda yakin akan menghapusnya?",

        freeCashInvite_str1: "Salin Berhasil",
        freeCashInvite_string1: "Tip:Hanya perlu ",
        freeCashInvite_string2: "untuk menarik ",
        freeCashInvite_string3: "Rp",
        freeCashInvite_uiStr1: "Kode Anda:",
        freeCashInvite_uiStr2: "Tip:Salin tautan Anda sendiri dan bagikan",

        freeCashInviteList_uiStr1: "Nomor",
        freeCashInviteList_uiStr2: "Waktu",
        freeCashInviteList_uiStr3: "Status",
        freeCashInviteList_uiStr4: "Bonusnya",
        freeCashInviteList_uiStr5: "Teman belum diundang",

        freeCashLayer_str1: "Berhasil mengikat kode share teman Anda!",
        freeCashLayer_string1: "Hanya perlu Rp ",
        freeCashLayer_string2: "untuk menarik Rp200",
        freeCashLayer_string3: "kode masukan",
        freeCashLayer_uiStr1: "Wow! Anda Punya ",
        freeCashLayer_uiStr2: "Hanya mengundang perangkat dan pengguna baru",
        freeCashLayer_uiStr3: "login dengan akun yang mengikat kode Anda",
        freeCashLayer_uiStr4: "adalah benar.",
        freeCashLayer_uiStr5: "Jangan bertanya lagi",

        bandUPLayer_str1: "silakan masukkan nama bank yang benar",
        bandUPLayer_str2: "silakan masukkan akun yang benar",

        pcardLayer_str1: "silakan masukkan nama yang benar",
        pcardLayer_str2: "silakan masukkan nama pannumber yang benar",

        taskItem_str1: "Hadiah diterima",

        daily7DaysVipItem_string1: "setidaknya total\nnilai",
        daily7DaysVipItem_string2: "mendapatkan",
        daily7DaysVipItem_string3: "Sekarang",
        daily7DaysVipItem_string4: "untuk",
        daily7DaysVipItem_string5: "hari",
        daily7DaysVipItem_string6: "misteri di",
        daily7DaysVipItem_string7: "hari ke",
        daily7DaysVipItem_string8: "bonus Harian*",
        daily7DaysVipItem_string9: "kotak misteri*",

        dailySign30DaysItem_string1: "Hari",

        dailySignItem_string1: "Hari",

        vipDailySignItem_string1: "x",
        vipDailySignItem_string2: "hari",

        VipCenterItem_uiStr1: "Senin",
        VipCenterItem_uiStr2: "bulan pertama",

        VipCenterLayer_uiStr1: "Jumlah\nTaruhan",
        VipCenterLayer_uiStr2: "Hadiah\nPromosi",
        VipCenterLayer_uiStr3: "Gaji\nMingguan",
        VipCenterLayer_uiStr4: "Gaji\nBulanan",
        VipCenterLayer_uiStr5: "Bingkai\nGambar",
        VipCenterLayer_uiStr6: "Ketersediaan",
        VipCenterLayer_uiStr7: "Angkat\nulang",

        vipInfoItem_string1: "hari",

        weekItem_string1: "x",
        weekItem_string2: "hari\n=",

        wksinL_str1: "hari ini memiliki tanda",

        kycFrame_str1: "hapus sukses kartu",
        kycFrame_str2: "tambah sukses UPI",
        kycFrame_str3: "tambah sukses pancard",
        kycFrame_str4: "tambah sukses bank",

        shareFrame_str1: "pengikatan berhasil!",
        shareFrame_str2: "Pengguna tidak ditemukan",
        shareFrame_str3: "Kode berbagi tidak ditemukan",
        shareFrame_str4: "Pengguna telah mengikat kode berbagi",
        shareFrame_str5: "tidak dapat menggunakan kode berbagi pada diri sendiri",
        shareFrame_str6: "pengikatan berhasil!",

        rummyContent_str1: "telah memenangkan permainan! \nAtur kartu Anda untuk poin terendah dan konfirmasi",

        rummyGameSocketanger_str1: "kegagalan operasi",

        rummyOperation_tip1: "Apakah Anda yakin ingin keluar dari permainan?",
        rummyOperation_tip2: "Ini akan mengakhiri permainanmu!\nApakah Anda yakin ingin Menampilkan?",

        rummyGameOver_string1: "Tunggu Permainan Berikutnya",
        rummyGameOver_string2: "Pertandingan selanjutnya dimulai ",

        rummyRectanglePoker_tip1: "Ini akan mengakhiri permainanmu!\nApakah Anda yakin ingin Menampilkan?",

        rummyPlayerItem_string1: "kalah di ",
        rummyPlayerItem_string2: "Tidak dikenal",

        threeMadnessMenu_str1: "Keripik saja tidak cukup untuk membayar tip",

        baseFrame_str1: "koneksi gagal, silakan coba lagi",
        baseFrame_str2: "Jaringan Anda tidak normal, tersambung kembali!",

        accountLayer_str1: "Nomor ponsel salah",//"Please enter 10 digits in phone!",
        accountLayer_str2: "Harap setujui perjanjian pengguna di bawah ini",
        accountLayer_str3: "Silakan isi nomor telepon dan kode verifikasi Anda!",
        accountLayer_str4: "Hanya dapat berisi angka",
        accountLayer_str5: "Dapatkan msg err",
        accountLayer_str6: "Galat kode verifikasi SMS",
        accountLayer_str7: "Kode telah dikirim.",
        accountLayer_string1: "kirim",
        accountLayer_string2: "62",
        accountLayer_string3: "s",
        accountLayer_uiStr1: "+62",
        accountLayer_uiStr2: "Masukkan Nomor Ponsel",
        accountLayer_uiStr3: "Masukkan OTP",

        logonLayer_str1: "Jaringan Anda tidak normal, tersambung kembali!",
        logonLayer_str2: "Dapatkan msg err",
        logonLayer_str3: "Harap setujui perjanjian pengguna di bawah ini",
        logonLayer_str4: "Anda telah memasuki server pengujian.",
        logonLayer_str5: "Gagal Mendapatkan Data Game!",
        logonLayer_tip1: "Pembaharuan gagal",
        logonLayer_tip2: "Versi baru terdeteksi, perbarui sekarang?",
        logonLayer_tip3: "Gagal Mendapatkan Data Game!",
        logonLayer_string1: "Versi:",

        multiPlatform_str1: "Gambar disimpan!",
        multiPlatform_str2: "Kegagalan Masuk",

        chatWindow_str1: "Kamu berbicara terlalu cepat, istirahatlah!",

        bankFrame_tip1: "Operasi sukses!",

        gameFrameEngine_str1: "kesalahan lainnya",
        gameFrameEngine_str2: "tidak menemukan info saya",
        gameFrameEngine_str3: "Skor Anda lebih rendah dari persyaratan minimum ruang permainan saat ini",

        roomTop_str1: "ID:",

        modifyFrame_str1: "Nama panggilan diubah!",
        modifyFrame_str2: "peralihan berhasil!",

        httpMgr_str1: "Kode telah dikirim.",
        httpMgr_str2: "modifikasi nama panggilan berhasil.",
        httpMgr_str3: "gagal mengubah nama panggilan",
        httpMgr_str4: "gagal mengubah potret kepala",
        httpMgr_str5: "Kesalahan respons Http",
        httpMgr_str6: "kesalahan jaringan",
        httpMgr_str7: "kesalahan jaringan, coba lagi",
        httpMgr_str8: "Kesalahan kode verifikasi SMS",
        httpMgr_str9: "Kode telah dikirim.",
        httpMgr_str10: "sukses",
        httpMgr_str11: "62",
        httpMgr_tip1: "Koneksi jaringan gagal. Silakan periksa dan sambung kembali",

        headTipWindow_string1: "ID:",

        hallRoomItem_string1: " Permainan POINT",
        hallRoomItem_string2: "Tak terbatas",

        wksignItem_string1: "HARI",

        csaddCashLayer_string1: "Kamu punya",
        csaddCashLayer_string2: "s untuk mengisi ulang.",

        gameAddCashCD_string1: "sedang diisi ulang, harap tunggu dia",

        hotUpdateLayer_string1: "mulai Unduh",
        hotUpdateLayer_string2: "memperbarui:",

        hotUpdateLayer_string3: "Tidak ada file manifes lokal yang ditemukan, pembaruan terbaru dilewati",
        hotUpdateLayer_string4: "Gagal mengunduh file manifes, pembaruan terkini dilewati",
        hotUpdateLayer_string5: "Sudah up to date dengan versi remote terbaru",
        hotUpdateLayer_string6: "Versi baru ditemukan, silakan coba perbarui",
        hotUpdateLayer_string7: "Pembaharuan gagal. ",
        hotUpdateLayer_string8: "Galat pemutakhiran aset: ",
        hotUpdateLayer_string9: 'Kemaskini ERROR_DECOMPRESS. ',
        loadingLayer_string1: "Memuatkan...",
        loadingLayer_string2: "versi:",
        before_placing_bet_first_1: "Sebelum menaruh taruhan di permainan, \nAnda harus membuat deposit pertama.",

        systenWindow_str1: "Permainan belum berakhir, chip yang Anda taruh tidak akan dapat dikembalikan, Anda yakin untuk pergi?",
        systenWindow_str2: "Apakah Anda yakin Anda ingin meninggalkan ruangan?",
        // get : "Get ₹",
    }

    //埃及
    private static EgpStr = {

        gameComStr: "اللعبة قيد التقدم ولا يمكن إنهاؤها.",
        public_phonelength_str: "10",

        public_coin_str: "EGP",
        public_coin_str1: "EGP",
        globalUserIten_str1: "احتفظ بسجل لمكاسبك وخسائرك.",
        globalUserIten_str2: "ابدأ برصيد كبير.",
        globalUserIten_str3: "العب بقدر الإمكان لتحسين مهاراتك.",
        globalUserIten_str4: "حدد هدفًا للفوز وابقَ مركزًا.",
        globalUserIten_str5: "انسحب عندما تكون متقدمًا.",
        globalUserIten_str6: "كن مستعدًا للمخاطرة.",
        globalUserIten_str7: "تعلم كيفية التعامل مع الخسارة.",

        AccountLogonLayer_str1: "أنت توافق أن عمرك 18+ وتقبل",
        AccountLogonLayer_str2: "احصل على ",

        channelInfo_string1: "رابط:",
        channelInfo_string2: "مفتاح:",

        BankruptcyActLayer_str1: "لقد شاركت بالفعل في هذا النشاط",

        LimitedTimeGiftActLayer_str1: "لقد قمت بشراء هذه الحزمة بالفعل",

        slotsMainLayer_str1: "فشل الرهان. يرجى المحاولة مرة أخرى لاحقًا!",
        slotsMainLayer_str2: "فشل الرهان",
        slotsMainLayer_tip1: "يحتاج الحد الأدنى ",
        slotsMainLayer_tip2: " للانضمام إلى اللعبة، يرجى إعادة الشحن!",
        slotsMainLayer_tip3: "تحتاج ",
        slotsMainLayer_tip4: " للعب اللعبة، يرجى إعادة الشحن!",
        slotsMainLayer_string1: "دوران مجاني: ",

        gameListLayer_str1: "لم يتم العثور على معلومات اللعبة، يرجى التحقق!",
        gameListLayer_str2: "في انتظار اكتمال التحديث",
        gameListLayer_str3: "فشل تحديث اللعبة!",

        settingLayer_string1: "الإصدار:",

        setupLNode_string1: "الإصدار:",

        ufousmeInfo_str1: "لا يمكن أن يكون الاسم المستعار فارغًا.",
        ufousmeInfo_str2: "تم النسخ بنجاح",
        ufousmeInfo_str3: "تم تعديل الاسم المستعار بنجاح.",
        ufousmeInfo_str4: "فشل تعديل الاسم المستعار",
        ufousmeInfo_string1: "رئيسي:",
        ufousmeInfo_string2: "القاعة:",
        ufousmeInfo_uiStr1: "الاسم",
        ufousmeInfo_uiStr2: "معرف اللعبة",
        ufousmeInfo_uiStr3: "النقود",
        ufousmeInfo_uiStr4: "الهاتف",
        ufousmeInfo_uiStr5: "اكتب اسمًا مستعارًا",
        ufousmeInfo_uiStr6: "بحد أقصى 12 حرفًا",

        firstRecharge_string1: "مكافأة",
        firstRecharge_uiStr1: "السعر:جنيه",

        freeShare_str1: "تم النسخ بنجاح",

        freeShare_string1: "تحتاج فقط",
        freeShare_string2: "لسحب 200 جنيه",

        shareNode_str1: "تم النسخ إلى الحافظة",

        hallEventCenterLayer_str1: "الحد الأدنى لمطالبة المكافأة:",
        hallEventCenterLayer_string1: "إعادة الشحن ",
        hallEventCenterLayer_string2: " مكافآت ",
        hallEventCenterLayer_string3: "الأعضاء الذين يجمعون أكثر من ",
        hallEventCenterLayer_string4: " رهانات هذا الأسبوع يمكنهم الفوز بما يصل إلى روبية ",
        hallEventCenterLayer_string5: " يوم الاثنين المقبل، كلما راهنت أكثر كلما زادت مكافأتك!",

        hallGetCash_string1: "إطار الصورة الشخصية",

        mailCaIten_string1: "المرسل: ",

        mailCalayer_str1: "تم حذف الرسائل المقروءة بنجاح",
        mailCalayer_str2: "لا توجد رسائل مقروءة",
        mailCalayer_uiStr: "لا توجد رسائل بريدية!",

        phoneCodeCheck_str1: "تم الربط بنجاح",
        phoneCodeCheck_str2: "رقم الهاتف خاطئ",
        phoneCodeCheck_str3: "اسم المستخدم أو OTP فارغ",
        phoneCodeCheck_str4: "تم إرسال الرمز",
        phoneCodeCheck_string1: "20",
        phoneCodeCheck_string2: "ث",
        phoneCodeCheck_string3: "إرسال",

        regainLayer_str1: "يرجى إعادة فتح نافذة 'المكافأة اليومية' لجمع المكافأة",
        regainLayer_str2: "احصل على ",
        regainLayer_str3: " بنجاح",
        regainLayer_string1: "مكافأتك اليومية جاهزة",
        regainLayer_string2: "المكافأة اليومية جاهزة خلال",
        regainLayer_uiStr1: "نصائح",

        service_uiStr1: "إذا كان لديك أي أسئلة، يرجى الاتصال بنا خدمة العملاء من الساعة 8:00 صباحًا حتى 9:00 مساءً من الاثنين إلى الأحد، باستثناء العطلات الرسمية.",
        serviceLayerNew_str1: "تم النسخ بنجاح!",

        shareCinLayer_str1: "تم النسخ بنجاح",
        shareCinLayer_string1: "عندما يسجل صديقك ويقوم بأول إعادة شحن جنيه\n",
        shareCinLayer_string2: " يمكنك الحصول على ",
        shareCinLayer_string3: " استرداد نقدي",
        shareCinLayer_string4: "رابط الربح:",
        shareCinLayer_uiStr1: "الإحالات مدى الحياة",
        shareCinLayer_uiStr2: "لاعبون فعالون",
        shareCinLayer_uiStr3: "أرباح مدى الحياة",
        shareCinLayer_uiStr4: "الأداء هذا الشهر",
        shareCinLayer_uiStr5: "إحالات جديدة",
        shareCinLayer_uiStr6: "أرباح الإحالات",
        shareCinLayer_uiStr7: "مستخدمون نشطون",
        shareCinLayer_uiStr8: "عمولة",
        shareCinLayer_uiStr9: "رصيد السحب:",
        ShareCinLayer_uiStr10: "يمكنك الربح في كل مرة يلعب أصدقاؤك.\nعمولتك هي المبلغ\nالذي يربحه أو يخسره أصدقاؤك في اللعبة\nمضروبًا في ",
        ShareCinLayer_uiStr11: "عمولات منشأة من قبل مستخدمين مسجلين حديثًا.\n(يتم التحديث كل 5 دقائق)",
        ShareCinLayer_uiStr12: "أرباح المستخدمين القدامى: دخل العمولة من المستخدمين القدامى النشطين هذا الشهر. كلما لعبوا أكثر، كلما ربحوا أكثر. (يتم التحديث كل 5 دقائق)",

        shareHisLayer_uiStr1: "سجل المعاملات",
        shareHisLayer_uiStr2: "مكافأتي",
        shareHisLayer_uiStr3: "الإحالات",
        shareHisLayer_uiStr4: "الوقت",
        shareHisLayer_uiStr5: "المكافأة",
        shareHisLayer_uiStr6: "إجمالي المكافأة:",
        shareHisLayer_uiStr7: "الإحالات:",
        shareHisLayer_uiStr8: "مكافأة الرهان:",
        shareHisLayer_uiStr9: "المعرف",
        shareHisLayer_uiStr10: "الاسم",
        shareHisLayer_uiStr11: "الحالة",
        shareHisLayer_uiStr12: "مكافأة اليوم",
        shareHisLayer_uiStr13: "إجمالي المكافأة",
        shareHisLayer_uiStr14: "لم تقم بإحالة أي أصدقاء بعد!",
        shareHisLayer_uiStr15: "الأصدقاء الذين أحلتهم سيظهرون هنا ابدأ بإحالة الأصدقاء لكسب المال!",
        shareHisLayer_uiStr16: "آخر 7 أيام",
        shareHisLayer_uiStr17: "آخر 7 أيام",
        shareHisLayer_uiStr18: "آخر 14 يومًا",
        shareHisLayer_uiStr19: "الشهر الماضي",

        shareTLayer_str1: "تم النسخ بنجاح",

        shopModifyNode_str1: "名字不能空",
        shopModifyNode_str2: "cpf不能为空",
        shopModifyNode_str3: "cpf不为11位",
        shopModifyNode_str4: "cpf不全是数字",
        shopModifyNode_str5: "信息上传成功",
        shopModifyNode_str6: "Falha na ligação da informação do CPF",

        shoonepNode_str1: "الرجاء تحديد مبلغ إعادة الشحن.",
        shoonepNode_str2: "تمت إضافة الرقائق إلى حسابك، يرجى التحقق!",
        shoonepNode_str3: "لا يمكن أن يكون اسم المستخدم فارغًا.",
        shoonepNode_str4: "رقم هاتفك غير صالح.",
        shoonepNode_str5: "تنسيق البريد الإلكتروني غير صالح.",
        shoonepNode_str6: "تم الربط بنجاح",
        shoonepNode_str7: "تنسيق رقم الهاتف أو البريد الإلكتروني غير صحيح.",
        shoonepNode_string1: "20",
        ShoonepNode_uiStr1: "احصل على استرداد نقدي 1٪ من\nمبلغ خسارتك",
        ShoonepNode_uiStr2: "الرجاء ملء المعلومات الصحيحة والصالحة. استخدام معلومات خاطئة قد يؤدي إلى فشل إعادة الشحن",
        ShoonepNode_uiStr3: "اسم المستخدم",
        ShoonepNode_uiStr4: "رقم الهاتف",
        ShoonepNode_uiStr5: "عنوان البريد الإلكتروني",
        ShoonepNode_uiStr6: "أدخل اسم مستخدم البنك",
        ShoonepNode_uiStr7: "أدخل رقم الهاتف",
        ShoonepNode_uiStr8: "أدخل عنوان البريد الإلكتروني",

        shopRecordItem_string1: "نجح",
        shopRecordItem_string2: "فشل",
        shopRecordItem_string3: ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'],
        shopRecordItem_string4: "مساءً",
        shopRecordItem_string5: "صباحًا",
        shopRecordItem_string6: "Inpay",
        shopRecordItem_string7: "PayU",
        shopRecordItem_string8: "UPI",
        shopRecordItem_string9: "PayTm",
        shopRecordItem_uiStr1: "مبلغ إعادة الشحن",
        shopRecordItem_uiStr2: "معرف إعادة الشحن",

        shopRecordOrderLayer_string1: "(المعرف ",

        signDailyAwardItem_string1: "أيام",

        signInLayer_str1: "وقت الجمع التالي بعد ",
        signInLayer_str2: "لم يتم تفعيل النشاط الأسبوعي",
        signInLayer_uiStr1: "القطع النقدية التالية في:",
        signInLayer_uiStr2: "اربط رقم هاتفك المحمول، واحصل على جنيه",
        signInLayer_uiStr3: "وانضم إلى جائزة تسجيل الدخول لمدة 7 أيام",
        signInLayer_uiStr4: "قم بإعادة شحن أي مبلغ لفتح",
        signInLayer_uiStr5: "مكافآت تسجيل الدخول!",
        signInLayer_uiStr6: "بعد تفعيل البطاقة الأسبوعية، ",
        signInLayer_uiStr7: "يمكنك استلام المكافآت.",

        turntableLayer_str1: "لقد استنفدت عدد المرات اليوم، يرجى العودة غدًا.",
        turntableLayer_str2: "فشل الحصول على المعلومات!",
        turntableLayer_str3: "تمت إضافة الرقائق إلى حسابك، يرجى التحقق!",
        turntableLayer_tip1: "إعادة الشحن ",
        turntableLayer_tip2: ",يمكنك الحصول على تدوير مجاني",

        verificationLayer_str1: "رقم هاتفك المحمول غير صالح",
        verificationLayer_str2: "تم إرسال رمز OTP بنجاح.",
        verificationLayer_str3: "الرجاء إدخال رمز OTP",
        verificationLayer_str4: "تم حفظ معلومات الحساب بنجاح!",
        verificationLayer_str5: "فشل حفظ معلومات الحساب!",
        verificationLayer_str6: "تم ربط حساب UPI بنجاح",
        verificationLayer_str7: "فشل حفظ حساب UPI!",
        verificationLayer_string1: "إرسال",

        vperLlayer_string: "تحتاج إلى إعادة الشحن ",

        withBack_str1: "وصلت مرات السحب اليوم إلى الحد الأقصى، يرجى العودة غدًا.",
        WithBack_str2: "فشل طلب السحب!!",
        WithBack_str3: "الرجاء تحديد مبلغ السحب.",
        WithBack_str4: "لا يمكن أن يتجاوز مبلغ السحب 10,000",
        WithBack_str5: "الرجاء ربط معلومات حساب السحب UPI",
        WithBack_str6: "الرجاء ملء رقم الحساب",
        WithBack_str7: "يحتوي رمز IFSC على مسافات",
        WithBack_str8: "الرجاء إدخال 11 رقمًا في IFSC",
        WithBack_str9: "رمز IFSC غير صالح، يجب أن تكون الأحرف الأربعة الأولى أحرف كبيرة، والخامس يجب أن يكون صفرًا",
        WithBack_str10: "الرجاء ملء جميع الفراغات الضرورية.",
        WithBack_str11: "يجب أن يكون رقم الحساب",
        WithBack_str12: "يحتوي رقم الهاتف المحمول على مسافات",
        WithBack_str13: "رقم الهاتف المحمول غير صالح",
        WithBack_str14: "لا يمكن أن يكون الاسم أقل من 5 أحرف",
        WithBack_str15: "يجب أن يحتوي الاسم على أحرف فقط",
        WithBack_str16: "بريد إلكتروني خاطئ",
        WithBack_str17: "الحد الأدنى لمبلغ السحب هو ",
        WithBack_str18: "تهانينا على الفوز بالعديد من المكافآت. اذهب للسحب الآن",

        WithBack_uiStr1: "الرصيد الإجمالي:",
        WithBack_uiStr2: "القيمة المتبقية:",
        WithBack_uiStr3: "لا يوجد حساب بطاقة بنكية:",
        WithBack_uiStr4: "الرجاء تحديد مبلغ السحب:",
        WithBack_uiStr5: "السحب عبر حسابي",
        WithBack_uiStr6: "1. يمكننا سحب مبلغ الفوز فقط. \n2. الوقت المتوقع للاستلام خلال 48 ساعة، يرجى الرجوع إلى البنك.",
        WithBack_uiStr7: "1. الحد الأدنى/الأقصى للمبلغ الذي يمكنك سحبه في كل مرة \nهو 100/10,000.\n2. المبلغ الذي يمكنك سحبه يحدده المبلغ الذي \nلديك (مبلغ حذاء اللاعبين الآخرين والمبلغ الذي وضعوه في \n3. سيتم خصم 3%-5% من مبلغ السحب كرسوم بوابة الدفع. \n4. سنتعامل مع طلبات السحب من الساعة 9 صباحًا حتى 6 مساءً. من الاثنين \nإلى الجمعة، باستثناء العطلات. \n5. يمكنك على الأرجح استلام المبلغ خلال 2-48 ساعة.",
        WithBack_uiStr8: "الوقت",
        WithBack_uiStr9: "الحساب البنكي",
        WithBack_uiStr10: "المبلغ",
        WithBack_uiStr11: "الحالة",
        WithBack_uiStr12: "المبلغ الإجمالي:",
        WithBack_uiStr13: "ملاحظة: يحتفظ فقط بـ 20 سجلاً لمدة تصل إلى 90 يومًا",

        WithBack_uiStr14: "القابل للسحب:",

        WithBackDetails_str1: "رقم الحساب غير صالح.",
        WithBackDetails_str2: "لا يمكن أن يكون اسم المستخدم فارغًا.",
        WithBackDetails_str3: "تنسيق PAN NO غير صحيح",
        WithBackDetails_str4: "رمز IFSC غير صالح",
        WithBackDetails_str5: "لا يمكن أن يكون البريد الإلكتروني فارغًا.",
        WithBackDetails_str6: "الرجاء تقديم عنوان بريد إلكتروني صحيح.",
        WithBackDetails_str7: "الرجاء إدخال رمز OTP.",
        WithBackDetails_str8: "خطأ في بت رمز OTP",
        withBackDetails_string1: "OTP",
        withBackDetails_uiStr1: "نوع الحساب:",
        withBackDetails_uiStr2: "بطاقة بنكية",
        withBackDetails_uiStr3: "الاسم",
        withBackDetails_uiStr4: "البريد الإلكتروني",
        withBackDetails_uiStr5: "PAN NO",
        withBackDetails_uiStr6: "رمز IFSC",
        withBackDetails_uiStr7: "رقم الحساب",
        withBackDetails_uiStr8: "مثال:123456@gmail.com",
        withBackDetails_uiStr9: "مثال:ABCDE1234D",
        withBackDetails_uiStr10: "مثال:ABCD0123456",
        withBackDetails_uiStr11: "نصيحة: يرجى التأكد من صحة رقم الحساب الخاص بك، نحن لا نتحمل أي مسؤولية ناتجة عن إدخال غير صحيح",
        withBackDetails_uiStr12: "أدخل اسمك",
        withBackDetails_uiStr13: "أدخل بريدك الإلكتروني",
        withBackDetails_uiStr14: "أدخل رقم PAN الخاص بك",
        withBackDetails_uiStr15: "أدخل رمز IFSC الخاص بك",
        withBackDetails_uiStr16: "أدخل رقم حسابك البنكي",
        withBackDetails_uiStr17: "أدخل اسمك",

        WithBackDetails_Brazil_str1: "حساب pix غير صالح.",
        WithBackDetails_Brazil_str2: "اسم pix غير صالح.",
        WithBackDetails_Brazil_str3: "cpf غير صالح.",
        WithBackDetails_Brazil_str4: "خطأ في نوع إدخال pix conta",
        WithBackDetails_Brazil_str5: "خطأ في طول إدخال pix conta",
        WithBackDetails_Brazil_str6: "خطأ في طول إدخال اسم pix",
        WithBackDetails_Brazil_str7: "خطأ في طول إدخال CPF",
        WithBackDetails_Brazil_str8: "خطأ في نوع إدخال CPF",
        WithBackDetails_Brazil_str9: "خطأ في تنسيق البريد الإلكتروني",
        withBackDetails_Brazil_uiStr1: "نوع PIX:",
        withBackDetails_Brazil_uiStr2: "حساب PIX:",
        withBackDetails_Brazil_uiStr3: "اسم PIX:",
        withBackDetails_Brazil_uiStr4: "CPF:",
        withBackDetails_Brazil_uiStr5: "الهاتف",
        withBackDetails_Brazil_uiStr6: "البريد الإلكتروني",
        withBackDetails_Brazil_uiStr7: "أدخل حساب PIX صالح",
        withBackDetails_Brazil_uiStr8: "الرجاء إدخال حامل PIX الخاص بك",
        withBackDetails_Brazil_uiStr9: "أدخل CPF مكون من 11 رقمًا",
        withBackDetails_Brazil_uiStr10: "CPF",

        WithBackDetails_Indonesia_str1: "لا يمكن أن يكون رقم البطاقة فارغًا.",
        WithBackDetails_Indonesia_str2: "اسم المستخدم مطلوب.",
        WithBackDetails_Indonesia_str3: "البريد الإلكتروني مطلوب.",
        WithBackDetails_Indonesia_str4: "تنسيق البريد الإلكتروني غير صحيح.",
        WithBackDetails_Indonesia_str5: "تنسيق إدخال رقم البطاقة غير صحيح.",
        WithBackDetails_Indonesia_str6: "طول رقم البطاقة غير صحيح.",
        WithBackDetails_Indonesia_str7: "طول اسم المستخدم غير صحيح",
        WithBackDetails_Indonesia_str8: "طول البريد الإلكتروني غير صحيح",
        withBackDetails_Indonesia_uiStr1: "CPF",
        withBackDetails_Indonesia_uiStr2: "الهاتف",
        withBackDetails_Indonesia_uiStr3: "البريد الإلكتروني",

        WithdrawLayer_str1: "الرجاء ملء جميع الفراغات الضرورية.",
        WithdrawLayer_str2: "الرجاء إدخال 11 رقمًا في ifsc",
        WithdrawLayer_str3: "يجب أن يكون مبلغ السحب بين 100 - 20000",
        WithdrawLayer_str4: "رصيدك الحالي غير كافٍ. فشل الاستخراج!",
        WithdrawLayer_str5: "يجب أن يكون رقم الحساب",
        WithdrawLayer_str6: "نجاح",
        WithdrawLayer_str7: "الاسم أقل من 50 حرفًا أو لا يمكن أن يحتوي على أرقام",
        WithdrawLayer_str8: "خطأ في الشبكة، حاول مرة أخرى",

        withdrawtip_string1: "مبلغ السحب + رسوم المعالجة ",
        withdrawtip_string2: "     = مبلغ الخصم من الحساب",
        withdrawtip_string3: "  = مبلغ الخصم من الحساب",
        withdrawtip_uiStr1: "مبلغ الاستلام (كبير)",

        witranLa_str1: "نجاح",
        witranLa_str2: "المبلغ أو معرف اللعبة فارغ",
        witranLa_string1: "يرجى التأكيد لتحويل ",
        witranLa_string2: " إلى المعرف ",

        witranLaHisItem_string1: "المعاملة",
        witranLaHisItem_string2: "فشل",
        witranLaHisItem_string3: "نجاح",

        without100Tips_tip1: "وصل مبلغ فوزك إلى",

        bdphoneLayer_str1: "رقم هاتفك المحمول غير صالح!",
        bdphoneLayer_str2: "الرجاء إدخال رمز OTP.",
        bdphoneLayer_str3: "خطأ في بت رمز OTP",
        bdphonelayer_str4: "طول رقم الهاتف المحمول خاطئ",
        bdphoneLayer_string1: "ث",
        bdphoneLayer_string2: "OTP",
        bdphonelayer_string3: "20",
        bdphonelayer_uiStr1: "+20 الهاتف",
        bdphonelayer_uiStr2: "أدخل OTP",

        yhitem_tip1: "هل أنت متأكد من الحذف؟",

        freeCashInvite_str1: "تم النسخ بنجاح",
        freeCashInvite_string1: "نصيحة: تحتاج فقط ",
        freeCashInvite_string2: "لسحب ",
        freeCashInvite_string3: "جنيه",
        freeCashInvite_uiStr1: "رمزك:",
        freeCashInvite_uiStr2: "نصيحة: انسخ رابطك الخاص وشاركه",

        freeCashInviteList_uiStr1: "الرقم",
        freeCashInviteList_uiStr2: "الوقت",
        freeCashInviteList_uiStr3: "الحالة",
        freeCashInviteList_uiStr4: "المكافأة",
        freeCashInviteList_uiStr5: "لم يتم دعوة أي أصدقاء بعد",

        freeCashLayer_str1: "تم ربط رمز المشاركة لصديقك بنجاح!",
        freeCashLayer_string1: "تحتاج فقط إلى جنيه ",
        freeCashLayer_string2: "لسحب 200 جنيه",
        freeCashLayer_string3: "أدخل الرمز",
        freeCashLayer_uiStr1: "واو! لقد حصلت على ",
        freeCashLayer_uiStr2: "فقط دعوة أجهزة ومستخدمين جدد",
        freeCashLayer_uiStr3: "تسجيل الدخول باستخدام حساب مرتبط برمزك",
        freeCashLayer_uiStr4: "صالح.",
        freeCashLayer_uiStr5: "لا تظهر مرة أخرى",

        bandUPLayer_str1: "الرجاء إدخال اسم بنك صحيح",
        bandUPLayer_str2: "الرجاء إدخال حساب صحيح",

        pcardLayer_str1: "الرجاء إدخال اسم صحيح",
        pcardLayer_str2: "الرجاء إدخال اسم ورقم PAN صحيحين",

        taskItem_str1: "تم استلام المكافأة",

        daily7DaysVipItem_string1: "إجمالي القيمة \nعلى الأقل",
        daily7DaysVipItem_string2: "احصل على",
        daily7DaysVipItem_string3: "الآن",
        daily7DaysVipItem_string4: "لمدة",
        daily7DaysVipItem_string5: "أيام",
        daily7DaysVipItem_string7: "اليوم",
        daily7DaysVipItem_string8: "مكافأة يومية*",
        daily7DaysVipItem_string9: "صندوق غامض*",

        dailySign30DaysItem_string1: "يوم",

        dailySignItem_string1: "يوم",

        vipDailySignItem_string1: "x",
        vipDailySignItem_string2: "يوم",

        VipCenterItem_uiStr1: "الاثنين",
        VipCenterItem_uiStr2: "الشهر الأول",

        VipCenterLayer_uiStr1: "مبلغ\nالرهان",
        VipCenterLayer_uiStr2: "مكافأة\nالترويج",
        VipCenterLayer_uiStr3: "الراتب\nالأسبوعي",
        VipCenterLayer_uiStr4: "الراتب\nالشهري",
        VipCenterLayer_uiStr5: "إطار\nالصورة",
        VipCenterLayer_uiStr6: "التوفر",
        VipCenterLayer_uiStr7: "مبلغ\nإعادة الشحن",

        vipInfoItem_string1: "يوم",

        weekItem_string1: "x",
        weekItem_string2: "أيام\n=",

        wksinL_str1: "تم التسجيل اليوم",

        kycFrame_str1: "تم حذف البطاقة بنجاح",
        kycFrame_str2: "تم إضافة UPI بنجاح",
        kycFrame_str3: "تم إضافة بطاقة PAN بنجاح",
        kycFrame_str4: "تم إضافة البنك بنجاح",

        shareFrame_str1: "تم الربط بنجاح!",
        shareFrame_str2: "لم يتم العثور على المستخدم",
        shareFrame_str3: "لم يتم العثور على رمز المشاركة",
        shareFrame_str4: "المستخدم قام بربط رمز المشاركة بالفعل",
        shareFrame_str5: "لا يمكن استخدام رمز المشاركة على نفسك",
        shareFrame_str6: "تم الربط بنجاح!",

        rummyContent_str1: " فاز باللعبة! \n رتب أوراقك لأقل النقاط وتأكد",

        rummyGameSocketanger_str1: "فشل العملية",

        rummyOperation_tip1: "هل أنت متأكد أنك تريد الانسحاب من اللعبة؟",
        rummyOperation_tip2: "هذا سينهي لعبتك! \nهل أنت متأكد أنك تريد العرض؟",

        rummyGameOver_string1: "انتظر اللعبة التالية",
        rummyGameOver_string2: "تبدأ اللعبة التالية في ",

        rummyRectanglePoker_tip1: "هذا سينهي لعبتك! \nهل أنت متأكد أنك تريد العرض؟",

        rummyPlayerItem_string1: "خسر في ",
        rummyPlayerItem_string2: "غير معروف",

        threeMadnessMenu_str1: "الرقائق غير كافية لدفع النصائح",

        baseFrame_str1: "فشل الاتصال، يرجى المحاولة مرة أخرى",
        baseFrame_str2: "شبكتك غير طبيعية، جاري إعادة الاتصال!",

        accountLayer_str1: "رقم الهاتف المحمول خاطئ",
        accountLayer_str2: "يرجى الموافقة على اتفاقية المستخدم أدناه",
        accountLayer_str3: "يرجى ملء رقم هاتفك ورمز التحقق!",
        accountLayer_str4: "يمكن أن يحتوي على أرقام فقط",
        accountLayer_str5: "خطأ في الحصول على الرسالة",
        accountLayer_str6: "خطأ في رمز التحقق عبر الرسائل القصيرة",
        accountLayer_str7: "تم إرسال الرمز.",
        accountLayer_string1: "إرسال",
        accountLayer_string2: "20",
        accountLayer_string3: "ث",
        accountLayer_uiStr1: "+20",
        accountLayer_uiStr2: "أدخل رقم الهاتف المحمول",
        accountLayer_uiStr3: "أدخل OTP",

        logonLayer_str1: "شبكتك غير طبيعية، جاري إعادة الاتصال!",
        logonLayer_str2: "خطأ في الحصول على الرسالة",
        logonLayer_str3: "يرجى الموافقة على اتفاقية المستخدم أدناه",
        logonLayer_str4: "لقد دخلت إلى خادم الاختبار.",
        logonLayer_str5: "فشل الحصول على بيانات اللعبة!",
        logonLayer_tip1: "فشل التحديث",
        logonLayer_tip2: "تم اكتشاف إصدار جديد، تحديث الآن؟",
        logonLayer_tip3: "فشل الحصول على بيانات اللعبة!",
        logonLayer_string1: "الإصدار:",

        multiPlatform_str1: "تم حفظ الصورة!",
        multiPlatform_str2: "فشل تسجيل الدخول",

        chatWindow_str1: "تتحدث بسرعة كبيرة، خذ قسطًا من الراحة!",

        bankFrame_tip1: "نجحت العملية!",

        gameFrameEngine_str1: "خطأ آخر",
        gameFrameEngine_str2: "لم يتم العثور على معلوماتي",
        gameFrameEngine_str3: "درجتك أقل من الحد الأدنى المطلوب لغرفة اللعبة الحالية",

        roomTop_str1: "المعرف:",

        modifyFrame_str1: "تم تعديل الاسم المستعار!",
        modifyFrame_str2: "تم التبديل بنجاح!",

        httpMgr_str1: "تم إرسال الرمز.",
        httpMgr_str2: "تم تعديل الاسم المستعار بنجاح.",
        httpMgr_str3: "فشل تعديل الاسم المستعار",
        httpMgr_str4: "فشل تعديل صورة الرأس",
        httpMgr_str5: "خطأ في استجابة HTTP",
        httpMgr_str6: "خطأ في الشبكة",
        httpMgr_str7: "خطأ في الشبكة، حاول مرة أخرى",
        httpMgr_str8: "خطأ في رمز التحقق عبر الرسائل القصيرة",
        httpMgr_str9: "تم إرسال الرمز.",
        httpMgr_str10: "نجاح",
        httpMgr_str11: "20",
        httpMgr_tip1: "فشل اتصال الشبكة. يرجى التحقق وإعادة الاتصال",

        headTipWindow_string1: "المعرف:",

        hallRoomItem_string1: " لعبة النقاط",
        hallRoomItem_string2: "غير محدود",

        wksignItem_string1: "يوم",

        csaddCashLayer_string1: "لديك",
        csaddCashLayer_string2: "ث لإعادة الشحن.",

        gameAddCashCD_string1: "جاري إعادة الشحن، يرجى الانتظار",

        hotUpdateLayer_string1: "بدء التنزيل",
        hotUpdateLayer_string2: "تحديث:",
        hotUpdateLayer_string3: "لم يتم العثور على ملف البيان المحلي، تم تخطي التحديث الساخن",
        hotUpdateLayer_string4: "فشل تنزيل ملف البيان، تم تخطي التحديث الساخن",
        hotUpdateLayer_string5: "محدث بالفعل بأحدث إصدار بعيد",
        hotUpdateLayer_string6: "تم العثور على إصدار جديد، يرجى محاولة التحديث",
        hotUpdateLayer_string7: "فشل التحديث. ",
        hotUpdateLayer_string8: "خطأ في تحديث الأصول: ",
        hotUpdateLayer_string9: "خطأ في تحديث ERROR_DECOMPRESS. ",
        loadingLayer_string1: " جاري التحميل... ",
        loadingLayer_string2: "الإصدار:",
        before_placing_bet_first_1: "قبل وضع الرهانات في اللعبة،\nتحتاج إلى إيداع أولاً.",

        systenWindow_str1: "اللعبة لم تنته بعد، الرقائق التي راهنت عليها لن يتم استردادها، هل أنت متأكد أنك تريد المغادرة؟",
        systenWindow_str2: "هل أنت متأكد أنك تريد مغادرة الغرفة؟",

        vipNewStr:"قم بالترقية إلى VIP للحصول على مكافآت نقدية!",
        vipNewStr1:"بدون حد للسحب",

        recordTStr1:"الوقت",
        recordTStr2:"الحساب البنكي",
        recordTStr3:"المبلغ",
        recordTStr4:"الحالة",
        recordTStr5:"ملاحظة: يتم الاحتفاظ بـ 20 سجلًا فقط لمدة تصل إلى 90 يومًا",
    }
}
