// //////////////vipConfig////
// ///////////////////////////
/**
 * Note: The original script has been commented out, due to the large number of changes in the script, there may be missing in the conversion, you need to convert it manually
 */
// import { sign } from "crypto";
// import { PublicDefine } from "../Model/PublicDefine";
// import { ExternalFun } from "./ExternalFun";
// 
// export class ShopItem{
//     public id:number;
//     public price:number;
//     public giveScore:number;
//     public leaveTime;
//     public timeValue:number;
//     public extraState:number = 0;//0不送 1倒计时或者永久 2倒计时结束
// }
// export class ShopConfig{
//     private static instance: ShopConfig;
//     //作为全局 安卓调用
//     public static getInstance(): ShopConfig {
//         if (!this.instance) {
//             this.instance = new ShopConfig();
//         }
//         return this.instance;
//     }
// 
//     public _shopConf:ShopItem[] = [];
//     public getItem(id:number):ShopItem{
//         return this._shopConf[id];
//     }
// 
//     public setData(data){
//         this._shopConf = [];
//         for(var i=0;i<data.length;i++){
//             var info = data[i];
//             var shopItem:ShopItem = new ShopItem();
//             shopItem.id = info.ID;
//             shopItem.price = info.PayAmount;
//             // shopItem.giveScore = info.GiveScore/10000;
//             shopItem.giveScore = info.GiveScore;
//             shopItem.leaveTime = info.LeaveTime;
//             shopItem.timeValue = info.TimeValue;
//             //初始化的时候用是否送钱判断
//             if(shopItem.giveScore == 0){
//                 shopItem.extraState = 0;
//             }else{
//                 shopItem.extraState = 1;
//             }
//             this._shopConf.push(shopItem);
//         }
//     }
// 
//     public getTimeSub(AllSecond){
//         // endTime = "2021-04-07 18:34:04";
//         // var time2 = endTime.replace(/\-/g,'/');
//         // var ends = new Date(endTime);
//         // var nowD = new Date();
//         // var sub = ends.getTime() - nowD.getTime();
//         // var AllSecond = sub/1000;
//         var onehour = 60*60;
//         var h = Math.floor(AllSecond/onehour);
//         var minute = Math.floor((AllSecond - h*onehour)/60);
//         var second = Math.floor(AllSecond-h*onehour-60*minute);
// 
//         var strH = h < 10 ? "0" + h : "" + h;
//         var strMinute = minute < 10 ? "0" + minute : "" + minute;
//         var strSecond = second < 10 ? "0" + second : "" + second;
// 
//         var timeDec = strH + ":" + strMinute + ":" + strSecond;
//         return timeDec;
//     }
// 
//     public getTimesArr(){
//         let _timeArr = [];
//         for(var i=0;i<this._shopConf.length;i++){
//             _timeArr.push(this._shopConf[i].timeValue)
//         }
//         return _timeArr;
//     }
// 
//     private timeArr = [];
//     public startTimerCD(){
//         this.clearTime();
//         this.timeArr = ShopConfig.getInstance().getTimesArr();
//         for(let i=0;i<this.timeArr.length;i++){
//             var time = this.timeArr[i];
//             if(time > 0){
//                 var timerid = setInterval(()=>{
//                     if(this.timeArr[i] == 0){
//                         this._shopConf[i].extraState = 2;
//                         clearInterval(this._timer[i]);
//                     }
//                     if(this.timeArr[i]>0){
//                         this.timeArr[i]--;
//                         // var id = ShopConfig.getInstance()._shopConf[i].id;
//                     }
//                     ExternalFun.getEventCenter().emit("Event_SHOP_CD",i,this.timeArr[i]);
//                 },1000,i);
//                 this._timer.push(timerid);
//             }else{
//                 this._timer.push(-1);
//             }
//         }
//     }
//     private _timer = [];
//     private clearTime(){
//         for(let i=0;i<this._timer.length;i++){
//             let timeID = this._timer[i];
//             if(timeID!=-1)
//             clearInterval(timeID);
//         }
//         this._timer = [];
//     }
// }
// 
// 
// export class HallConfig{
//     public static bHasVipLevel = false;
//     public static bHasSignConfig = false;
//     public static bHasGetCashBack = false;
//     public static bHasCashOutDetail = false;
//     public static withdrawDetails = null;
// 
//     public static _Roominfolist = null;
//     public static get Roominfolist(){
//         if(!this._Roominfolist){
//             var titleObj = {};
//             var info = Object.create(null);
//             info.wKindMask = PublicDefine.wKindMask_TeenPatti;
//             info.titleNum = 5;
//             info.titleList = ["Boot","Min Buyin","Max Chaal","Max Pot","Join"];
//             titleObj[PublicDefine.wKindMask_TeenPatti] = info;
// 
//             var info_rm = Object.create(null);
//             info_rm.wKindMask = PublicDefine.wKindMask_Rummy;
//             info_rm.titleNum = 4;
//             info_rm.titleList = ["Point Value","Min Entry","Max Players","Join"];
//             titleObj[PublicDefine.wKindMask_Rummy] = info_rm;
// 
//             var info_cb = Object.create(null);
//             info_cb.wKindMask = PublicDefine.wKindMask_CallBreak;
//             info_cb.titleNum = 3;
//             info_cb.titleList = ["Registry Free","Reward","Join"];
//             titleObj[PublicDefine.wKindMask_CallBreak] = info_cb;
// 
//             var info_ab = Object.create(null);
//             info_ab.wKindMask = PublicDefine.wKindMask_AndarBahar;
//             info_ab.titleNum = 3;
//             info_ab.titleList = ["Boot","Min Entry","Join"];
//             titleObj[PublicDefine.wKindMask_AndarBahar] = info_ab;
//             this._Roominfolist = titleObj;
//             var info_tc = Object.create(null);
//             info_tc.wKindMask = PublicDefine.wKindMask_TexasCowboy;
//             info_tc.titleNum = 3;
//             info_tc.titleList = ["Boot","Min Entry","Join"];
//             titleObj[PublicDefine.wKindMask_TexasCowboy] = info_tc;
//             this._Roominfolist = titleObj;
//             var info_ab = Object.create(null);
//             info_ab.wKindMask = PublicDefine.wKindMask_TPWar;
//             info_ab.titleNum = 3;
//             info_ab.titleList = ["Boot","Min Entry","Join"];
//             titleObj[PublicDefine.wKindMask_TPWar] = info_ab;
//             this._Roominfolist = titleObj;
//         }
//         return this._Roominfolist;
//     }
//     public static oldsignState:OldSignState = null;
//     public static setOldUserSignState(data){
//         cc.log("setOldUserSignState",data)
//         if(this.oldsignState == null){
//             this.oldsignState = new OldSignState();
//         }
//         cc.log("setOldUserSignState2",data)
// 
//         this.oldsignState.cbOver = data.cbOver;
//         this.oldsignState.SeriesDate = data.SeriesDate;
//         this.oldsignState.TodaySignIned = data.TodaySignIned;
//         this.oldsignState.SinginHistroy = this.oldsignState.getHisArr(data.SinginHistroy);
//         cc.log("SinginHistroy",this.oldsignState.SinginHistroy)
// 
//     }
//     public static vip7daysArray:Array<sevenVipConfigItem> = [];
//     public static setVip7DaysData(data){
//         HallConfig.vip7daysArray = [];
//         for(let i=0;i<data.length;i++){
//             var item = data[i];
//             var itemdata:sevenVipConfigItem = new sevenVipConfigItem();
//             itemdata.ConfigID = item.ConfigID;
//             itemdata.VipID = item.VipID;
//             itemdata.PayAmount = item.PayAmount;
//             itemdata.GetAmount = item.GetAmount;
//             itemdata.ValidDays = item.ValidDays;
//             itemdata.GetTimes = item.GetTimes;
//             itemdata.cbEnable = item.cbEnable;
//             itemdata.VipName = item.VipName;
//             itemdata.Dailybonus = item.Dailybonus;
//             itemdata.Mysterybonus = item.Mysterybonus;
//             itemdata.NormalMinScore = item.NormalMinScore;
//             itemdata.NormalMaxScore = item.NormalMaxScore;
//             itemdata.WillGetLowScore = item.WillGetLowScore;
//             HallConfig.vip7daysArray.push(itemdata);
//         }
//     }
// 
//     public static vipStatus:VipState = null;
//     public static setVipStatus(data){
//         if(this.vipStatus == null){
//             this.vipStatus = new VipState();
//         }
//         this.vipStatus.LeftTimes = data.LeftTimes;
//         // this.vipStatus.MemberOrder = data.MemberOrder;
//         this.vipStatus.TodayGet = data.TodayGet;
//     }
// 
//     public static signState:SignState = null;
//     public static setSignState(data){
//         if(this.signState == null){
//             this.signState = new SignState();
//         }
//         this.signState.SeriesDate = data.SeriesDate;
//         this.signState.TodaySignIned = data.TodaySignIned;
//         this.signState.SinginHistroy = data.SinginHistroy;
//         this.signState.nGotPackageID = this.signState.getHisArr(data.SinginHistroy);
// 
//     }
// 
//     public static sign7daysArray:Array<sevenDaysSignItem> = [];
//     public static setSign7DaysConfig(data){
//         this.sign7daysArray = [];
//         for(let i=0;i<data.length;i++){
//             let signItem:sevenDaysSignItem = new sevenDaysSignItem();
//             signItem.TypeID = data[i].TypeID;
//             signItem.BoxLevel = data[i].BoxLevel;
//             signItem.NeedDay = data[i].NeedDay;
//             signItem.Describe = data[i].Describe;
//             signItem.Vip1Get = data[i].Vip1Get;
//             signItem.Vip2Get = data[i].Vip2Get;
//             signItem.Vip3Get = data[i].Vip3Get;
//             signItem.RandMin = data[i].RandMin;
//             signItem.RandMax = data[i].RandMax;
//             this.sign7daysArray.push(signItem);
//         }
//     }
// 
// 
//     ////反水///
//     public static cashbackData:CashBackData = null;
//     public static setCashbackData(data){
//         if(!this.cashbackData){
//             this.cashbackData = new CashBackData();
//         }
//         this.cashbackData.cashback = data.cashback;
//     }
// }
// export class OldSignState{
//     public cbOver = 0;
//     public SeriesDate = 0;
//     public TodaySignIned = 0;
//     public SinginHistroy = null;
//     public nGotPackageID:number[] = [];
//     public getHisArr(SinginHistroy){
//         if(!SinginHistroy)return [];
//         var nGotPackageID = SinginHistroy.split(';');
//         var maxdays = 3;
//         var arr = [];
//         for(let i=0;i<maxdays;i++){
//             arr[i] = 0;
//         }
// 
//         for(let i=0;i<nGotPackageID.length;i++){
//             if(nGotPackageID[i]){
//                 arr[nGotPackageID[i]-1] = 1;
//             }
//         }
// 
//         return arr;
//     }
// }
// 
// 
// export class SignState{
//     public SeriesDate:number = 0;
//     public TodaySignIned:number = 0;
//     public SinginHistroy:string = "";
//     public nGotPackageID:number[] = [];
//     public getHisArr(SinginHistroy){
//         var nGotPackageID = SinginHistroy.split(';');
//         var maxdays = 7;
//         var arr = [];
//         for(let i=0;i<maxdays;i++){
//             arr[i] = 0;
//         }
//         for(let i=0;i<nGotPackageID.length;i++){
//             if(nGotPackageID[i]){
//                 arr[nGotPackageID[i]-1] = 1;
//             }
//         }
//         return arr;
//     }
// }
// export class sevenDaysSignItem{
//     public TypeID:number = 0;
//     public BoxLevel:number = 0;
//     public NeedDay:number = 0;
//     public Describe:string = "";
//     public Vip1Get:number = 0;
//     public Vip2Get:number = 0;
//     public Vip3Get:number = 0;
//     public RandMin:number = 0;
//     public RandMax:number = 0;
// }
// 
// export class VipState{
//     public LeftTimes:number = 0;
//     public TodayGet:number = 0;
//     // public MemberOrder:number = 0;
// }
// //////////////vipConfig////
// export class sevenVipConfigItem{
//     public ConfigID:number=0;
//     public VipID:number=0;
//     public PayAmount:number=0;
//     public GetAmount:number=0;
//     public ValidDays:number=0;
//     public GetTimes:number=0;
//     public cbEnable:number=0;
//     public VipName:number=0;
//     public Dailybonus:number=0;
//     public Mysterybonus:number=0;
//     public NormalMinScore:number=0;
//     public NormalMaxScore:number=0;
//     public WillGetLowScore:number=0;
// }
// export class CashBackData{
//     public cashback:number = 0;
// }
// ///////////////////////////
