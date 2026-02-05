// import { _decorator, ss, ssed, untNo } from 'cc';
// import exp = require("constants");
// import { MyByteArray } from "../../../../Script/MyByteArray";
// import { resourceLimits } from "worker_threads";

// export class CMD_GetUserPlazaDataSuccess {
//    // public szUserDataJson:string;
//    // public constructor() {
//    // };
//    // public read(byte: MyByteArray): CMD_GetUserPlazaDataSuccess {
//    //     var result: CMD_GetUserPlazaDataSuccess = new CMD_GetUserPlazaDataSuccess();
//    //     try{
//    //         result.szUserDataJson = byte.Pop_String(512);
//    //     }catch(e){
//    //     }
//    //     return result;
//    // }
//     public GiveScore: number;  	//获得的余额奖励
//     public GiveCashBack: number; //获得的cashback奖励
//     public GiveARound: number; 	//获得的普通转盘个数
//     public GiveBRound: number;	//获得的钻石转盘个数
//     public szUserDataJson: string;		//获奖之后最新的用户全局动态（VIP等级 vip可领取状态 每日登录奖励 余额 cashaback 转盘次数 。。全部在此，增加一个转盘结果 ） 512
//     public read(byte: MyByteArray): CMD_GetUserPlazaDataSuccess { 
//         var result: CMD_GetUserPlazaDataSuccess = new CMD_GetUserPlazaDataSuccess();
//         result.GiveScore = byte.Pop_Score();
//         result.GiveCashBack = byte.Pop_Score();
//         result.GiveARound = byte.Pop_Byte();
//         result.GiveBRound = byte.Pop_Byte();
//         result.szUserDataJson = byte.Pop_String(512);
//         return result;
//     }
// }

// export class CMD_ConfigServer {
//     public wTableCount: number;                     //
//     public wChairCount: number;                     //
//     // public wServerLevel: number;                    //
//     public wServerType: number;                     //
//     public dwServerRule: number;                    //
//     public read(byte: MyByteArray): CMD_ConfigServer {
//         var result: CMD_ConfigServer = new CMD_ConfigServer();
//         result.wTableCount = byte.Pop_UInt16();
//         result.wChairCount = byte.Pop_UInt16();
//        // result.wServerLevel = byte.Pop_UInt16();

//         result.wServerType = byte.Pop_UInt16();
//         result.dwServerRule = byte.Pop_UInt32();

//         return result;
//     }
// }

// export class CMD_UserVipConfigResult {
//     public CurrentVipLevel: number;
//     public AllPayAmount: number;
//    // public StepNextPayAmount:number;
//    // public CurrentVipAmount:number;
//    // public NextVipLevel:number;
//    // public NextVipAmount:number;
//     public VipLevelCount: number;
//     public constructor() {
//     };

//     public read(byte: MyByteArray): CMD_UserVipConfigResult {
//         var result: CMD_UserVipConfigResult = new CMD_UserVipConfigResult();
//         try {
//         result.CurrentVipLevel = byte.Pop_Byte();
//         result.AllPayAmount = byte.Pop_UInt32();
//            // result.StepNextPayAmount = byte.Pop_UInt32();
//            // result.CurrentVipAmount = byte.Pop_UInt32();
//            // result.NextVipLevel = byte.Pop_Byte();
//            // result.NextVipAmount = byte.Pop_UInt32();
//         result.VipLevelCount = byte.Pop_Byte();

//         } catch (e) {

//         }
//         return result;
//     }
// }

// // export class tagVipLevelConfig {
// //     public cbLevelID: number;						//等级
// //     public PayAmount: number;
// //     public read(byte: MyByteArray): tagVipLevelConfig {
// //         // var result: tagVipLevelConfig = new tagVipLevelConfig();
// //         // result.cbLevelID = byte.Pop_Byte();
// //         // result.PayAmount = byte.Pop_UInt32();

// //         // return result;
// //     }
// // }

// // // export class CMD_GetUserVipRewordResult{
// // ////     public EventID:number;
// // ////     public GiveInsure:number;  	//获得的余额奖励
// // //// 	public GiveCashBack:number; //获得的cashback奖励
// // //// 	public GiveARound:number; 	//获得的普通转盘个数
// // //// 	public GiveBRound:number;	//获得的钻石转盘个数
// // //// 	public szUserDataJson:string;		//获奖之后最新的用户全局动态（VIP等级 vip可领取状态 每日登录奖励 余额 cashaback 转盘次数 。。全部在此 ） 512
// // ////     public read(byte: MyByteArray): CMD_GetUserVipRewordResult {
// // ////         var result: CMD_GetUserVipRewordResult = new CMD_GetUserVipRewordResult();
// // ////         result.EventID = byte.Pop_UInt16();
// // ////         result.GiveInsure = byte.Pop_Score();
// // ////         result.GiveCashBack = byte.Pop_Score();
// // ////         result.GiveARound = byte.Pop_Byte();
// // ////         result.GiveBRound = byte.Pop_Byte();
// // ////         result.szUserDataJson = byte.Pop_String(512);
// // ////         return result;
// // ////     }
// // //// }
// // export class CMD_GetUserRewordResult {
// //     public dwAllDayCount: number; //总天数（如果没有参与 此值为0）
// //     public dwHaveGetDayCount: number;//已经领取的天数
// //     public dwCanGetDayCount: number;//可以领取的天数
// //     public GiveInsure: number;  	//获得的余额奖励
// //     public GiveCashBack: number; //获得的cashback奖励
// //     public GiveARound: number; 	//获得的普通转盘个数
// //     public GiveBRound: number;	//获得的钻石转盘个数
// //     public szUserDataJson: string;		//获奖之后最新的用户全局动态（VIP等级 vip可领取状态 每日登录奖励 余额 cashaback 转盘次数 。。全部在此 ） 512
// //     public read(byte: MyByteArray): CMD_GetUserRewordResult {
// //         // var result: CMD_GetUserRewordResult = new CMD_GetUserRewordResult();
// //         // result.dwAllDayCount = byte.Pop_UInt16();
// //         // result.dwHaveGetDayCount = byte.Pop_UInt16();
// //         // result.dwCanGetDayCount = byte.Pop_UInt16();

// //         // result.GiveInsure = byte.Pop_Score();
// //         // result.GiveCashBack = byte.Pop_Score();
// //         // result.GiveARound = byte.Pop_Byte();
// //         // result.GiveBRound = byte.Pop_Byte();
// //         // result.szUserDataJson = byte.Pop_String(512);
// //         // return result;
// //     }
// // }
// // //// export class DBO_DayCardConfig{
// // ////     //活动相关
// // //// 	public  dwAllDayCount:number; //总天数（如果没有参与 此值为0）
// // //// 	public  dwHaveGetDayCount:number;//已经领取的天数
// // //// 	public  dwCanGetDayCount:number;//可以领取的天数
// // //// 	public  wCount:number;							//商品数量（商品信息解析对应下面结构体）
// // ////     public  dwGiveScore;//每日金币
// // ////     public  dwGiveCashBack;//每日cashback
// // ////     public  dwGiveARound;//每日普通转盘
// // ////     public  dwGiveBRound;//每日钻石转盘
// // ////     public read(byte: MyByteArray): DBO_DayCardConfig {
// // ////         var result: DBO_DayCardConfig = new DBO_DayCardConfig();
// // ////         result.dwAllDayCount = byte.Pop_UInt16();
// // ////         result.dwHaveGetDayCount = byte.Pop_UInt16();
// // ////         result.dwCanGetDayCount = byte.Pop_UInt16();
// // ////         result.wCount = byte.Pop_UInt16();
// // ////         result.dwGiveScore = byte.Pop_Score();
// // ////         result.dwGiveCashBack = byte.Pop_Score();
// // ////         result.dwGiveARound = byte.Pop_UInt16();
// // ////         result.dwGiveBRound = byte.Pop_UInt16();
// // ////         return result;
// // ////     }
// // //// }
// // export class tagDayCardItemGoldHead {
// //     public Count: number; //配置个数
// //     public read(byte: MyByteArray): tagDayCardItemGoldHead {
// //         // var result: tagDayCardItemGoldHead = new tagDayCardItemGoldHead();
// //         // result.Count = byte.Pop_Byte();
// //         // return result;
// //     }
// // }
// // export class tagDayCardItemGold {
// //     public ID;//ID
// //     public cbCommodityType;//商品类型
// //     public cbHaveBuy; //是否已经购买
// //     public dwPrice;//价格
// //     public dwOnceGetScore;//立即获得
// //     public dwDayCount;//领取天数
// //     public LeftTimeSec;//倒计时
// //     public dwAllPersonCashBack;//总赠送
// //     public dwDayGiveCashBack;//每日领取
// //     public dwLastDayCashBack;//最后一日领取
// //     public CommodityID: string;//商品ID
// //     public read(byte: MyByteArray): tagDayCardItemGold {
// //         // var result: tagDayCardItemGold = new tagDayCardItemGold();
// //         // result.ID = byte.Pop_Byte();
// //         // result.cbCommodityType = byte.Pop_Byte();
// //         // result.cbHaveBuy = byte.Pop_Byte();
// //         // result.dwPrice = byte.Pop_UInt32();
// //         // result.dwOnceGetScore = byte.Pop_UInt32();
// //         // result.dwDayCount = byte.Pop_UInt16();
// //         // result.LeftTimeSec = byte.Pop_UInt32();
// //         // result.dwAllPersonCashBack = byte.Pop_Score();
// //         // result.dwDayGiveCashBack = byte.Pop_Score();
// //         // result.dwLastDayCashBack = byte.Pop_Score();
// //         // result.CommodityID = byte.Pop_String(33);
// //         // return result;
// //     }
// // }
// // export class tagDayCardItem {
// // //    //活动相关
// //     public ID: number;
// //     public cbCommodityType: number;
// //     public dwPrice: number;//价格
// //     public dwOnceGetScore: number;//立即获得
// //     public dwDayCount: number;//领取天数
// //     public dwGiveScore: number;//
// //     public dwGiveCashBack: number;//每日cashback
// //     public dwGiveARound: number;//每日普通转盘
// //     public dwGiveBRound: number;//每日钻石转盘
// //     public CommodityID: string;
// //     public read(byte: MyByteArray): tagDayCardItem {
// //         // var result: tagDayCardItem = new tagDayCardItem();
// //         // result.ID = byte.Pop_Byte();
// //         // result.cbCommodityType = byte.Pop_Byte();
// //         // result.dwPrice = byte.Pop_UInt32();
// //         // result.dwOnceGetScore = byte.Pop_UInt32();
// //         // result.dwDayCount = byte.Pop_UInt16();
// //         // result.dwGiveScore = byte.Pop_Score();
// //         // result.dwGiveCashBack = byte.Pop_Score();
// //         // result.dwGiveARound = byte.Pop_UInt16();
// //         // result.dwGiveBRound = byte.Pop_UInt16();
// //         // result.CommodityID = byte.Pop_String(33);

// //         // return result;
// //     }
// // }
// // export class CMD_PlayOneRound {
// //     public dwUserID: number;  //UserID可不传 ，服务端知道
// //     public cbRoundType: number;
// //     public lDataLenth: number = 5;
// //     public toByteArray(): MyByteArray {
// //         // var result: MyByteArray = new MyByteArray();
// //         // result.createBuff(this.lDataLenth);
// //         // result.Append_UInt32(this.dwUserID);//string   //32
// //         // result.Append_Byte(this.cbRoundType);//string   //32

// //         // return result;
// //     }
// // }
// // export class CMD_UseRoundResultResult {
// //     public RoundResultID: number; //转动奖区结果
// //     public GiveScore: number;  	//获得的余额奖励
// //     public GiveCashBack: number; //获得的cashback奖励
// //     public GiveARound: number; 	//获得的普通转盘个数
// //     public GiveBRound: number;	//获得的钻石转盘个数
// //     public szUserDataJson: string;		//获奖之后最新的用户全局动态（VIP等级 vip可领取状态 每日登录奖励 余额 cashaback 转盘次数 。。全部在此，增加一个转盘结果 ） 512
// //     public read(byte: MyByteArray): CMD_UseRoundResultResult {
// //         // var result: CMD_UseRoundResultResult = new CMD_UseRoundResultResult();
// //         // result.RoundResultID = byte.Pop_Byte();
// //         // result.GiveScore = byte.Pop_Score();
// //         // result.GiveCashBack = byte.Pop_Score();
// //         // result.GiveARound = byte.Pop_Byte();
// //         // result.GiveBRound = byte.Pop_Byte();
// //         // result.szUserDataJson = byte.Pop_String(512);
// //         // return result;
// //     }
// // }
// // export class CMD_CS_ShareChildUserList {
// //     public dwUserID: number;  //UserID可不传 ，服务端知道
// //     public PageIndex: number; //下线列表分页 页号 ，首次传1
// //     public lDataLenth = 8;
// //     public toByteArray(): MyByteArray {
// //         // var result: MyByteArray = new MyByteArray();
// //         // result.createBuff(this.lDataLenth);
// //         // result.Append_UInt32(this.dwUserID);//string   //32
// //         // result.Append_UInt32(this.PageIndex);//string   //32

// //         // return result;
// //     }
// // }
// // export class CMD_ShareDayCollectList {
// //     public dwUserID: number; //领取类型  1 人头费 2充值奖励
// //     public DaysCount: number;
// //     public lDataLenth = 5;
// //     public toByteArray(): MyByteArray {
// //         // var result: MyByteArray = new MyByteArray();
// //         // result.createBuff(this.lDataLenth);
// //         // result.Append_UInt32(this.dwUserID);//string   //32
// //         // result.Append_Byte(this.DaysCount);//string   //32
// //         // return result;
// //     }
// // }
// // //// export class CMD_SharePersonCollectList{
// // ////     public dwUserID:number; //领取类型  1 人头费 2充值奖励
// // ////     public lDataLenth = 4;
// // ////     public toByteArray():MyByteArray
// // ////     {
// // ////         var result:MyByteArray = new MyByteArray();
// // ////         result.createBuff(this.lDataLenth);
// // ////         result.Append_UInt32(this.dwUserID);//string   //32
// // ////         return result;
// // ////     }
// // //// }
// // export class CMD_GetShareRewordType {
// // //    // public dwUserID;
// //     public cbRewordType; //领取类型  1 人头费 2充值奖励
// //     public lDataLenth = 1;
// //     public toByteArray(): MyByteArray {
// //         // var result: MyByteArray = new MyByteArray();
// //         // result.createBuff(this.lDataLenth);
// // //        // result.Append_UInt32(this.dwUserID);//string   //32
// //         // result.Append_Byte(this.cbRewordType);//string   //32
// //         // return result;
// //     }
// // }
// // export class DBO_ShareUserPageHeadGold {
// //     public NeedRecharge: number;            //激活需充值
// //     public SelfPersonReword: number;            //自己人头奖励
// //     public ChildPersonReword: number;            //下线激活奖励
// //     public SerialRewordRate: number;           //流水奖励比例
// //     public AllChildCount: number;         //总人数
// //     public AllValidCount: number;         //有效人数
// //     public AllHistroyGetReword: number;      //总历史奖励
// //     public MonthNewUser: number;      //本月新下线数量
// //     public MonthNewReword: number;      //本月新下线奖励
// //     public MonthOldUser: number;      //本月老下线数量
// //     public MonthOldReword: number;      //本月老下线奖励
// //     public CanWinthDraw: number;      //可提现
// //     public wShareUrl: string;        //分享专属链接（分享url）
// //     public read(byte: MyByteArray): DBO_ShareUserPageHeadGold {
// //         // var result: DBO_ShareUserPageHeadGold = new DBO_ShareUserPageHeadGold();
// //         // result.NeedRecharge = byte.Pop_Score();
// //         // result.SelfPersonReword = byte.Pop_Score();
// //         // result.ChildPersonReword = byte.Pop_Score();
// //         // result.SerialRewordRate = byte.Pop_Score();
// //         // result.AllChildCount = byte.Pop_UInt16();
// //         // result.AllValidCount = byte.Pop_UInt16();
// //         // result.AllHistroyGetReword = byte.Pop_Score();
// //         // result.MonthNewUser = byte.Pop_UInt16();
// //         // result.MonthNewReword = byte.Pop_Score();
// //         // result.MonthOldUser = byte.Pop_UInt16();
// //         // result.MonthOldReword = byte.Pop_Score();
// //         // result.CanWinthDraw = byte.Pop_Score();
// //         // result.wShareUrl = byte.Pop_String(256);
// //         // return result;
// //     }
// // }
// // ////dayItemnun
// // export class DBO_ShareDayCollectListHead {
// //     public ItemCount: number;            //（配置项）人头奖励
// //     public read(byte: MyByteArray): DBO_ShareDayCollectListHead {
// //         // var result: DBO_ShareDayCollectListHead = new DBO_ShareDayCollectListHead();
// //         // result.ItemCount = byte.Pop_Byte();
// //         // return result;
// //     }
// // }
// // ////
// // export class tagShareDayCollectItem {
// //     public szDate: string;//日期
// //     public BonusTotal: number; //金额
// //     public Referrals: number; //金额
// //     public BetBonus: number; //金额
// //     public read(byte: MyByteArray): tagShareDayCollectItem {
// //         // var result: tagShareDayCollectItem = new tagShareDayCollectItem();
// //         // result.szDate = byte.Pop_String(12);
// //         // result.BonusTotal = byte.Pop_Score();
// //         // result.Referrals = byte.Pop_Score();
// //         // result.BetBonus = byte.Pop_Score();
// //         // return result;
// //     }
// // }
// // ////down players
// // export class DBO_SharePersonCollectListHead {
// //     public ItemCount: number;            //（配置项）人头奖励
// //     public read(byte: MyByteArray): DBO_SharePersonCollectListHead {
// //         // var result: DBO_SharePersonCollectListHead = new DBO_SharePersonCollectListHead();
// //         // result.ItemCount = byte.Pop_Byte();
// //         // return result;
// //     }
// // }
// // export class tagSharePersonCollectItem {
// //     public GameID: number;
// //     public szNickName: string;//昵称
// //     public Status: number;
// //     public TodayBonus: number; //金额
// //     public TotalBonus: number; //金额
// //     public read(byte: MyByteArray): tagSharePersonCollectItem {
// //         // var result: tagSharePersonCollectItem = new tagSharePersonCollectItem();
// //         // result.GameID = byte.Pop_UInt32();
// //         // result.szNickName = byte.Pop_String(32);
// //         // result.Status = byte.Pop_Byte();
// //         // result.TodayBonus = byte.Pop_Score();
// //         // result.TotalBonus = byte.Pop_Score();
// //         // return result;
// //     }
// // }
// // export class DBO_PDDPageInfo {
// //     public WillGetScore: number;//预备提现
// //     public CanWithDraw: number;//0 不可提 1可提
// //     public szShareUrl: string;//分享链接
// //     public read(byte: MyByteArray): DBO_PDDPageInfo {
// //         // var result: DBO_PDDPageInfo = new DBO_PDDPageInfo();
// //         // result.WillGetScore = byte.Pop_Score();
// //         // result.CanWithDraw = byte.Pop_Byte();
// //         // result.szShareUrl = byte.Pop_String(256);
// //         // return result;
// //     }
// // }
// // export class DBO_SharePddChildListHead {
// //     public ItemCount: number;
// //     public read(byte: MyByteArray): DBO_SharePddChildListHead {
// //         // var result: DBO_SharePddChildListHead = new DBO_SharePddChildListHead();
// //         // result.ItemCount = byte.Pop_Byte();
// //         // return result;
// //     }
// // }
// // export class tagSharePddChildItem {
// //     public GameID: number;
// //     public szNickName: string;//昵称
// //     public Status: number;//0 无效 1激活
// //     public Bonus: number; //金额
// //     public szTime: string;//时间
// //     public read(byte: MyByteArray): tagSharePddChildItem {
// //         // var result: tagSharePddChildItem = new tagSharePddChildItem();
// //         // result.GameID = byte.Pop_UInt32();
// //         // result.szNickName = byte.Pop_String(32);
// //         // result.Status = byte.Pop_Byte();
// //         // result.Bonus = byte.Pop_Score();
// //         // result.szTime = byte.Pop_String(16);
// //         // return result;
// //     }
// // }
// // export class DBO_ShareWithDrawResult {
// //     public GetWithDraw: number;//获取的提现金额
// //     public szContent: string;  //描述提示内容
// //     public read(byte: MyByteArray): DBO_ShareWithDrawResult {
// //         // var result: DBO_ShareWithDrawResult = new DBO_ShareWithDrawResult();
// //         // result.GetWithDraw = byte.Pop_Score();
// //         // result.szContent = byte.Pop_String(256);
// //         // return result;
// //     }
// // };
// // export class DBO_PDDWithDrawResult {
// //     public GetWithDraw: number;//获取的提现金额
// //     public szContent: string;  //描述提示内容
// //     public read(byte: MyByteArray): DBO_PDDWithDrawResult {
// //         // var result: DBO_PDDWithDrawResult = new DBO_PDDWithDrawResult();
// //         // result.GetWithDraw = byte.Pop_Score();
// //         // result.szContent = byte.Pop_String(256);
// //         // return result;
// //     }
// // };
// // export class DBO_ShareUserPageHead {
// // //    // public wCount:number;				   //发送列表数量（个体信息参靠以下结构体）
// //     public PersonGive: number;            //（配置项）人头奖励
// //     public PayGiveRate: number;           //（配置项）充值奖励比例
// //     public AllChildCount: number;         //（统计汇总）总人数
// //     public AllValidCount: number;         //（统计汇总）有效人数
// //     public AllHistroyGetReword: number;    //（统计汇总）总历史领取
// //     public ValiadSerieal: number;    //有效流水达标
// //     public ValiadPay: number;           //有效充值达标
// //     public PersonRewordStep;      //记录已领取人头数节点
// //     public PayRewordStep;      //记录已领取充值节点
// //     public PersonTarget;        //人数目标节点（也就是需要绘制目标角标的节点），中间有节点可能玩家没进来领取，但是可领取状态，也就是说 
// //     public PayTarget;      //充值目标节点（同上）
// //     public szPersonNodes: string; //人头进度节点
// //     public szPayNodes: string; //充值进度节点
// //     public szPersonTargetNote: string;//人头进度目标描述（目标节点的角标显示内容）
// //     public szPayTargetNote: string;        //充值进度目标描述（目标节点的角标显示内容
// //     public wShareUrl: string;        //（配置项）分享专属链接
// //     public read(byte: MyByteArray): DBO_ShareUserPageHead {
// //         // var result: DBO_ShareUserPageHead = new DBO_ShareUserPageHead();
// // //        // result.wCount = byte.Pop_UInt16();
// //         // result.PersonGive = byte.Pop_UInt16();
// //         // result.PayGiveRate = byte.Pop_Score();
// // //        // result.wPageCount = byte.Pop_UInt16();
// //         // result.AllChildCount = byte.Pop_UInt16();
// //         // result.AllValidCount = byte.Pop_UInt16();
// //         // result.AllHistroyGetReword = byte.Pop_Score();
// //         // result.ValiadSerieal = byte.Pop_Score();
// //         // result.ValiadPay = byte.Pop_Score();
// //         // result.PersonRewordStep = byte.Pop_UInt32();
// //         // result.PayRewordStep = byte.Pop_UInt32();
// //         // result.PersonTarget = byte.Pop_UInt32();
// //         // result.PayTarget = byte.Pop_UInt32();

// //         // result.szPersonNodes = byte.Pop_String(256);
// //         // result.szPayNodes = byte.Pop_String(256);
// //         // result.szPersonTargetNote = byte.Pop_String(256);
// //         // result.szPayTargetNote = byte.Pop_String(256);
// //         // result.wShareUrl = byte.Pop_String(256);

// // //        // result.WillGetPersonReword = byte.Pop_UInt32();
// // //        // result.WillGetPayReword = byte.Pop_UInt32();
// //         // return result;
// //     }
// // }
// // ////分享领取
// // export class CMD_GetShareRewordResult {
// //     public GetType: number;
// //     public GiveScore: number;  	//获得的余额奖励
// //     public GiveCashBack: number; //获得的cashback奖励
// //     public GiveARound: number; 	//获得的普通转盘个数
// //     public GiveBRound: number;	//获得的钻石转盘个数
// //     public szUserDataJson: string;		//获奖之后最新的用户全局动态（VIP等级 vip可领取状态 每日登录奖励 余额 cashaback 转盘次数 。。全部在此，增加一个转盘结果 ） 512
// //     public read(byte: MyByteArray): CMD_GetShareRewordResult {
// //         // var result: CMD_GetShareRewordResult = new CMD_GetShareRewordResult();
// //         // result.GetType = byte.Pop_Byte();
// //         // result.GiveScore = byte.Pop_Score();
// //         // result.GiveCashBack = byte.Pop_Score();
// //         // result.GiveARound = byte.Pop_Byte();
// //         // result.GiveBRound = byte.Pop_Byte();
// //         // result.szUserDataJson = byte.Pop_String(512);
// //         // return result;
// //     }
// // }
// // ////
// // export class tagShareChildItem {
// // //    //活动相关
// //     public dwGameID: number;//GameID
// //     public dwHistroyReword: number;//历史返佣
// //     public dwWillReword: number;//当前可领返佣
// //     public szNickName: string;//昵称
// //     public read(byte: MyByteArray): tagShareChildItem {
// //         // var result: tagShareChildItem = new tagShareChildItem();
// //         // result.dwGameID = byte.Pop_UInt32();
// //         // result.dwHistroyReword = byte.Pop_Score();
// //         // result.dwWillReword = byte.Pop_Score();
// //         // result.szNickName = byte.Pop_String(32);
// //         // return result;
// //     }
// // }
// // export class CMD_UserRoundGameConfigResult {
// //     public NormalCount; //普通转盘奖区数据个数
// //     public DimondCount; //钻石转盘奖区数据个数
// //     public read(byte: MyByteArray): CMD_UserRoundGameConfigResult {
// //         // var result: CMD_UserRoundGameConfigResult = new CMD_UserRoundGameConfigResult();
// //         // result.NormalCount = byte.Pop_Byte();
// //         // result.DimondCount = byte.Pop_Byte();
// //         // return result;
// //     }
// // }
// // export class tagRoundCofigItem {
// //     public RoundType; //1 普通转盘 2钻石转盘
// //     public AreaID;	//奖区
// //     public RewordType; //奖品类型 1 现金 2 cashback
// //     public RewordNum;// 数额
// //     public read(byte: MyByteArray): tagRoundCofigItem {
// //         // var result: tagRoundCofigItem = new tagRoundCofigItem();
// //         // result.RoundType = byte.Pop_Byte();
// //         // result.AreaID = byte.Pop_Byte();
// //         // result.RewordType = byte.Pop_Byte();
// //         // result.RewordNum = byte.Pop_UInt16();
// //         // return result;
// //     }
// // }
// // ////////新转盘
// // export class CMD_TurnTableInfoResult {
// //     public CurTurnTableCount: number;  //当前转盘剩余次数
// //     public TableItemCount: number;//转盘奖区数
// //     public PayAmount: number;
// //     public NeedRecharge: number;
// //     public szCurTurnTableKey: string;	//当前转盘key
// //     public szStepRecharge: string;
// //     public szTargetStep: string;//下个目标
// //     public szRechargeRateconf: string;//分开;
// //     public read(byte: MyByteArray): CMD_TurnTableInfoResult {
// //         // var result: CMD_TurnTableInfoResult = new CMD_TurnTableInfoResult();
// //         // result.CurTurnTableCount = byte.Pop_Byte();
// //         // result.TableItemCount = byte.Pop_Byte();
// //         // result.PayAmount = byte.Pop_Score();
// //         // result.NeedRecharge = byte.Pop_Score();
// //         // result.szCurTurnTableKey = byte.Pop_String(32);
// //         // result.szStepRecharge = byte.Pop_String(128);
// //         // result.szTargetStep = byte.Pop_String(32);
// //         // result.szRechargeRateconf = byte.Pop_String(64);
// //         // return result;
// //     }
// // }
// // export class turntableInfo {
// //     public awardType: number;
// //     public lottery: number;
// //     public valid: boolean;
// // }
// // export class tagRoundCofigItemNew {
// //     public AreaID;	//奖区
// //     public cash;
// //     public bonus;
// //     public read(byte: MyByteArray): tagRoundCofigItemNew {
// //         // var result: tagRoundCofigItemNew = new tagRoundCofigItemNew();
// //         // result.AreaID = byte.Pop_Byte();
// //         // result.cash = byte.Pop_Byte();
// //         // result.bonus = byte.Pop_UInt16();
// //         // return result;
// //     }
// // }
// // export class CMD_PlayTurnTable {
// //     public dwUserID: number;  //UserID可不传 ，服务端知道
// //     public TurnTableKey: string;
// //     public lDataLenth = 4 + 64;
// //     public toByteArray(): MyByteArray {
// //         // var result: MyByteArray = new MyByteArray();
// //         // result.createBuff(this.lDataLenth);
// //         // result.Append_UInt32(this.dwUserID);//string   //32
// //         // result.Append_UTF16le(this.TurnTableKey, 32);//string   //32

// //         // return result;
// //     }
// // }
// // export class CMD_PlayTurnTableResult {
// //     public dwUserID;
// //     public cbAreaID;//获奖区域索引
// //     public Score; //更新后的财富
// //     public Insure;//更新后的财富
// // //    // public UserBanlance;//更新后的财富
// //     public CashBack;//更新后的财富
// //     public CanCashBack;//更新后的财富
// //     public GiveScore;//奖励金币
// //     public GiveCashBack;//奖励CashBack
// //     public LeftTimes;//次数
// //     public read(byte: MyByteArray): CMD_PlayTurnTableResult {
// //         // var result: CMD_PlayTurnTableResult = new CMD_PlayTurnTableResult();
// //         // result.dwUserID = byte.Pop_UInt32();
// //         // result.cbAreaID = byte.Pop_Byte();
// //         // result.Score = byte.Pop_Score();
// //         // result.Insure = byte.Pop_Score();
// // //        // result.UserBanlance = byte.Pop_Score();
// //         // result.CashBack = byte.Pop_Score();
// //         // result.CanCashBack = byte.Pop_Score();
// //         // result.GiveScore = byte.Pop_Score();
// //         // result.GiveCashBack = byte.Pop_Score();
// //         // result.LeftTimes = byte.Pop_Byte();
// //         // return result;
// //     }
// // }
// // //////商品//////
// // export class CMD_UserRechargeConfigResult {
// //     public PayCount: number;//首充
// //     public Count: number;//商品个数
// //     public read(byte: MyByteArray): CMD_UserRechargeConfigResult {
// //         // var result: CMD_UserRechargeConfigResult = new CMD_UserRechargeConfigResult();
// //         // result.PayCount = byte.Pop_UInt16();
// //         // result.Count = byte.Pop_Byte();
// //         // return result;
// //     }
// // }
// // export class tagRechargeConfig {
// //     public ID: number;
// //     public cbCommodityType: number;//商品类型
// //     public cbPrice: number; //价格
// //     public cbAmount: number;
// //     public NormalGive: number;//默认赠送百分比
// //     public FirstGive: number;//首充赠送百分比
// //     public cbCommodityID: string;	//商品ID					
// //     public read(byte: MyByteArray): tagRechargeConfig {
// //         // var result: tagRechargeConfig = new tagRechargeConfig();
// //         // result.ID = byte.Pop_Byte();
// //         // result.cbCommodityType = byte.Pop_Byte();
// //         // result.cbPrice = byte.Pop_Int32();
// //         // result.cbAmount = byte.Pop_Int32();
// //         // result.NormalGive = byte.Pop_Score();
// //         // result.FirstGive = byte.Pop_Score();
// //         // result.cbCommodityID = byte.Pop_String(33);

// //         // return result;
// //     }
// // }
// // ////签到状态
// // export class CMD_CheckInInfo {
// //     public SigninAllDays: number;//
// //     public wSeriesDate: number;	//					
// //     public bTodayChecked: boolean; //
// //     public SinginHistroy: string; //
// //     public read(byte: MyByteArray): CMD_CheckInInfo {
// //         // var result: CMD_CheckInInfo = new CMD_CheckInInfo();
// //         // result.SigninAllDays = byte.Pop_Byte();
// //         // result.wSeriesDate = byte.Pop_UInt16();
// //         // result.bTodayChecked = byte.Pop_Boolean();
// //         // result.SinginHistroy = byte.Pop_String(128);
// //         // return result;
// //     }
// // }
// // ////签到
// // export class CMD_CheckInResult {
// //     public bSussed: boolean;							//成功标识
// // //    //赠送奖品
// //     public GiveScore: number;
// //     public GiveCashBack: number;
// //     public GiveARound: number;
// //     public GiveBRound: number;
// //     public szUserDataJson: string;		//获奖之后最新的用户全局动态（VIP等级 vip可领取状态 每日登录奖励 余额 cashaback 转盘次数 。。全部在此 ） 512
// //     public szNotifyContent: string;				//提示内容
// //     public read(byte: MyByteArray): CMD_CheckInResult {
// //         // var result: CMD_CheckInResult = new CMD_CheckInResult();
// //         // result.bSuccessed = byte.Pop_Boolean();
// //         // result.GiveScore = byte.Pop_Score();
// //         // result.GiveCashBack = byte.Pop_Score();
// //         // result.GiveARound = byte.Pop_Byte();
// //         // result.GiveBRound = byte.Pop_Byte();
// //         // result.szUserDataJson = byte.Pop_String(512);
// //         // result.szNotifyContent = byte.Pop_String(128);
// //         // return result;
// //     }
// // }
// // export class CMD_CashBack {
// // //    //赠送奖品
// //     public GiveScore: number;
// //     public GiveCashBack: number;
// //     public GiveARound: number;
// //     public GiveBRound: number;
// //     public szUserDataJson: string;		//获奖之后最新的用户全局动态（VIP等级 vip可领取状态 每日登录奖励 余额 cashaback 转盘次数 。。全部在此 ） 512
// //     public szNotifyContent: string;				//提示内容
// //     public read(byte: MyByteArray): CMD_CashBack {
// //         // var result: CMD_CashBack = new CMD_CashBack();
// //         // result.GiveScore = byte.Pop_Score();
// //         // result.GiveCashBack = byte.Pop_Score();
// //         // result.GiveARound = byte.Pop_Byte();
// //         // result.GiveBRound = byte.Pop_Byte();
// //         // result.szUserDataJson = byte.Pop_String(512);
// //         // result.szNotifyContent = byte.Pop_String(128);
// //         // return result;
// //     }
// // }
// // export class CMD_GetUserTransferInfo {
// //     public Score;
// //     public Insure;
// // //    // public DayTransferLimit; //每日转出额度上限
// // //    // public DayReceiveLimit;// 每日转入额度上限
// // //    // public TodayTransfer;//今日已转出
// // //    // public TodayReceive;//今日已转入
// //     public read(byte: MyByteArray): CMD_GetUserTransferInfo {
// //         // var result: CMD_GetUserTransferInfo = new CMD_GetUserTransferInfo();
// //         // result.Score = byte.Pop_Score();
// //         // result.Insure = byte.Pop_Score();
// // //        // result.DayTransferLimit = byte.Pop_Score();
// // //        // result.DayReceiveLimit = byte.Pop_Score();
// // //        // result.TodayTransfer = byte.Pop_Score();
// // //        // result.TodayReceive = byte.Pop_Score();
// //         // return result;
// //     }
// // }
// // export class DBO_TransferOrderListHead {
// //     public AllItemCount;         //总条数
// //     public AllPageCount;         //总页数
// //     public CurPageCount;  //本次发送条数（用于取尾部分结构体个数）
// //     public read(byte: MyByteArray): DBO_TransferOrderListHead {
// //         // var result: DBO_TransferOrderListHead = new DBO_TransferOrderListHead();
// //         // result.AllItemCount = byte.Pop_UInt16();
// //         // result.AllPageCount = byte.Pop_UInt16();
// //         // result.CurPageCount = byte.Pop_Byte();
// //         // return result;
// //     }
// // }
// // export class tagTransferChildItem {
// //     public dwGameID;//目标GameID
// //     public szNickName: string;//昵称
// //     public Score; //金额
// //     public Status; //状态 0 处理中 1 失败 2成功
// //     public szTime: string;//时间
// //     public read(byte: MyByteArray): tagTransferChildItem {
// //         // var result: tagTransferChildItem = new tagTransferChildItem();
// //         // result.dwGameID = byte.Pop_UInt32();
// //         // result.szNickName = byte.Pop_String(32);
// //         // result.Score = byte.Pop_Score();
// //         // result.Status = byte.Pop_Byte();
// //         // result.szTime = byte.Pop_String(33);
// //         // return result;
// //     }
// // }
// // export class CMD_Transfer {
// //     public dwTargetGameID;	//目标用户GameID
// //     public Score; //金额
// //     public lDataLenth = 12;
// //     public toByteArray(): MyByteArray {
// //         // var result: MyByteArray = new MyByteArray();
// //         // result.createBuff(this.lDataLenth);
// //         // result.Append_UInt32(this.dwTargetGameID);
// // //        // result.Append_UInt32(this.Score);
// //         // result.AddJet_Score(this.Score);
// //         // return result;
// //     }
// // }
// // //// export class CMD_TransferOrderList{
// // ////     public dwUserID;  //不用赋值
// // //// 	public PageIndex;//第几页 初始化时传1
// // ////     public OrderType;
// // ////     public lDataLenth = 9;
// // ////     public toByteArray():MyByteArray
// // ////     {
// // ////         var result:MyByteArray = new MyByteArray();
// // ////         result.createBuff(this.lDataLenth);
// // ////         result.Append_UInt32(this.dwUserID);
// // ////         // result.Append_UInt32(this.Score);
// // ////         result.Append_UInt32(this.PageIndex);
// // ////         result.Append_Byte(this.OrderType);
// // ////         return result;
// // ////     }
// // //// }
// // //// export class CMD_TransferResult{
// // ////     public Score;
// // //// 	public Insure;
// // //// 	// public DayTransferLimit; //每日转出额度上限
// // //// 	// public DayReceiveLimit;// 每日转入额度上限
// // //// 	// public TodayTransfer;//今日已转出
// // //// 	// public TodayReceive;//今日已转入
// // ////     public read(byte: MyByteArray): CMD_TransferResult {
// // ////         var result: CMD_TransferResult = new CMD_TransferResult();
// // ////         result.Score = byte.Pop_Score();
// // ////         result.Insure = byte.Pop_Score();
// // ////         // result.DayTransferLimit = byte.Pop_Score();
// // ////         // result.DayReceiveLimit = byte.Pop_Score();
// // ////         // result.TodayTransfer = byte.Pop_Score();
// // ////         // result.TodayReceive = byte.Pop_Score();
// // ////         return result;
// // ////     }
// // //// }
// // export class DBO_CashOutOrderListHead {
// //     public AllItemCount: number;
// //     public read(byte: MyByteArray): DBO_CashOutOrderListHead {
// //         // var result: DBO_CashOutOrderListHead = new DBO_CashOutOrderListHead();
// //         // result.AllItemCount = byte.Pop_Byte();
// //         // return result;
// //     }
// // }
// // export class tagCashOutChildItem {
// //     public Score: number; //金额
// //     public szNickName: string;//昵称
// //     public szAuntNo: string;//账号
// //     public szStatus: string;//状态
// //     public szTime: string;//时间
// //     public read(byte: MyByteArray): tagCashOutChildItem {
// //         // var result: tagCashOutChildItem = new tagCashOutChildItem();
// //         // result.Score = byte.Pop_Score();
// //         // result.szNickName = byte.Pop_String(32);
// //         // result.szAccountNo = byte.Pop_String(32);
// //         // result.szStatus = byte.Pop_String(12);
// //         // result.szTime = byte.Pop_String(33);
// //         // return result;
// //     }
// // }
// // export class CMD_LoadEveryDayReword {
// //     public dwUserID;	//目标用户GameID
// //     public OperType; //金额
// //     public cbAutoRequst;
// //     public lDataLenth = 6;
// //     public toByteArray(): MyByteArray {
// //         // var result: MyByteArray = new MyByteArray();
// //         // result.createBuff(this.lDataLenth);
// //         // result.Append_UInt32(this.dwUserID);
// //         // result.Append_Byte(this.OperType);
// //         // result.Append_Byte(this.cbAutoRequst);
// //         // return result;
// //     }
// // }
// // export class CMD_LoadEveryDayLogonReword {
// //     public WillGetCashBack: number;//可领取的cashback，（每次显示大厅时拉取）如果值大于0 自动弹出，让用户手动领取，如果值为0 则不弹出。除非提供了手动呼出此界面，则显示倒计时
// //     public LeftSecond: number;//剩余时间 秒数 客户端格式化为 00:00:00
// //     public CanShowWindow: number;
// //     public read(byte: MyByteArray): CMD_LoadEveryDayLogonReword {
// //         // var result: CMD_LoadEveryDayLogonReword = new CMD_LoadEveryDayLogonReword();
// //         // result.WillGetCashBack = byte.Pop_Score();
// //         // result.LeftSecond = byte.Pop_UInt32();
// //         // result.CanShowWindow = byte.Pop_Byte();
// //         // return result;
// //     }
// // }
// // export class SUB_GIVE_REVRYDAY_LOGONREWORD {
// //     public RewordCashBack: number;//获得的cashback
// //     public CanCashBack;
// //     public CashBack;
// //     public read(byte: MyByteArray): SUB_GIVE_REVRYDAY_LOGONREWORD {
// //         // var result: SUB_GIVE_REVRYDAY_LOGONREWORD = new SUB_GIVE_REVRYDAY_LOGONREWORD();
// //         // result.RewordCashBack = byte.Pop_Score();
// //         // result.CanCashBack = byte.Pop_Score();
// //         // result.CashBack = byte.Pop_Score();
// //         // return result;
// //     }
// // }
// // //// // new------------------------
// // //// export class CMD_LoginGameMsg {
// // ////     public m_kindId: number;
// // ////     public m_kindVersion = 101122049;
// // ////     public m_deviceType = 0x10;
// // ////     public m_userID;
// // ////     public szDynamicPass;
// // ////     public szRoomPasswd = "";
// // ////     public szMachine;
// // ////     public toByteArray(): MyByteArray {
// // ////         var result: MyByteArray = new MyByteArray();
// // ////         result.createBuff(213);
// // ////         result.Append_UInt16(this.m_kindId);
// // ////         result.Append_UInt32(this.m_kindVersion);
// // ////         result.Append_Byte(this.m_deviceType);
// // ////         //这个字段不知道 是啥？
// // ////         result.Append_UInt16(0x0011);
// // ////         result.Append_UInt16(255);
// // ////         result.Append_UInt32(this.m_userID);
// // ////         result.Append_String_new(this.szDynamicPass, 33);
// // ////         result.Append_String_new(this.szRoomPasswd, 33);
// // ////         result.Append_String_new(this.szMachine, 33);
// // ////         return result;
// // ////     }
// // //// }

// // /**
// //  * Note: The original script has been commented out, due to the large number of changes in the script, there may be missing in the conversion, you need to convert it manually
// //  */
// // // import exp = require("constants");
// // // import { MyByteArray } from "../../../../Script/MyByteArray";
// // // import { resourceLimits } from "worker_threads";
// // // export class CMD_GetUserPlazaDataSuccess {
// // //     // public szUserDataJson:string;
// // //     // public constructor() {
// // //     // };
// // // 
// // //     // public read(byte: MyByteArray): CMD_GetUserPlazaDataSuccess {
// // //     //     var result: CMD_GetUserPlazaDataSuccess = new CMD_GetUserPlazaDataSuccess();
// // //     //     try{
// // //     //         result.szUserDataJson = byte.Pop_String(512);
// // //     //     }catch(e){
// // // 
// // //     //     }
// // //     //     return result;
// // //     // }
// // //     public GiveScore: number;  	//获得的余额奖励
// // //     public GiveCashBack: number; //获得的cashback奖励
// // //     public GiveARound: number; 	//获得的普通转盘个数
// // //     public GiveBRound: number;	//获得的钻石转盘个数
// // //     public szUserDataJson: string;		//获奖之后最新的用户全局动态（VIP等级 vip可领取状态 每日登录奖励 余额 cashaback 转盘次数 。。全部在此，增加一个转盘结果 ） 512
// // //     public read(byte: MyByteArray): CMD_GetUserPlazaDataSuccess {
// // //         var result: CMD_GetUserPlazaDataSuccess = new CMD_GetUserPlazaDataSuccess();
// // //         result.GiveScore = byte.Pop_Score();
// // //         result.GiveCashBack = byte.Pop_Score();
// // //         result.GiveARound = byte.Pop_Byte();
// // //         result.GiveBRound = byte.Pop_Byte();
// // //         result.szUserDataJson = byte.Pop_String(512);
// // //         return result;
// // //     }
// // // }
// // // export class CMD_ConfigServer {
// // //     public wTableCount: number;                     //
// // //     public wChairCount: number;                     //
// // //     // public wServerLevel: number;                    //
// // //     public wServerType: number;                     //
// // //     public dwServerRule: number;                    //
// // // 
// // // 
// // //     public read(byte: MyByteArray): CMD_ConfigServer {
// // //         var result: CMD_ConfigServer = new CMD_ConfigServer();
// // //         result.wTableCount = byte.Pop_UInt16();
// // //         result.wChairCount = byte.Pop_UInt16();
// // //         // result.wServerLevel = byte.Pop_UInt16();
// // // 
// // //         result.wServerType = byte.Pop_UInt16();
// // //         result.dwServerRule = byte.Pop_UInt32();
// // // 
// // //         return result;
// // //     }
// // // }
// // // 
// // // export class CMD_UserVipConfigResult {
// // //     public CurrentVipLevel: number;
// // //     public AllPayAmount: number;
// // //     // public StepNextPayAmount:number;
// // //     // public CurrentVipAmount:number;
// // //     // public NextVipLevel:number;
// // //     // public NextVipAmount:number;
// // //     public VipLevelCount: number;
// // //     public constructor() {
// // //     };
// // // 
// // //     public read(byte: MyByteArray): CMD_UserVipConfigResult {
// // //         var result: CMD_UserVipConfigResult = new CMD_UserVipConfigResult();
// // //         try {
// // //             result.CurrentVipLevel = byte.Pop_Byte();
// // //             result.AllPayAmount = byte.Pop_UInt32();
// // //             // result.StepNextPayAmount = byte.Pop_UInt32();
// // //             // result.CurrentVipAmount = byte.Pop_UInt32();
// // //             // result.NextVipLevel = byte.Pop_Byte();
// // //             // result.NextVipAmount = byte.Pop_UInt32();
// // //             result.VipLevelCount = byte.Pop_Byte();
// // // 
// // //         } catch (e) {
// // // 
// // //         }
// // //         return result;
// // //     }
// // // }
// // // export class tagVipLevelConfig {
// // //     public cbLevelID: number;						//等级
// // //     public PayAmount: number;
// // //     public read(byte: MyByteArray): tagVipLevelConfig {
// // //         var result: tagVipLevelConfig = new tagVipLevelConfig();
// // //         result.cbLevelID = byte.Pop_Byte();
// // //         result.PayAmount = byte.Pop_UInt32();
// // // 
// // //         return result;
// // //     }
// // // 
// // // }
// // // 
// // // // export class CMD_GetUserVipRewordResult{
// // // //     public EventID:number;
// // // //     public GiveInsure:number;  	//获得的余额奖励
// // // // 	public GiveCashBack:number; //获得的cashback奖励
// // // // 	public GiveARound:number; 	//获得的普通转盘个数
// // // // 	public GiveBRound:number;	//获得的钻石转盘个数
// // // // 	public szUserDataJson:string;		//获奖之后最新的用户全局动态（VIP等级 vip可领取状态 每日登录奖励 余额 cashaback 转盘次数 。。全部在此 ） 512
// // // 
// // // //     public read(byte: MyByteArray): CMD_GetUserVipRewordResult {
// // // //         var result: CMD_GetUserVipRewordResult = new CMD_GetUserVipRewordResult();
// // // //         result.EventID = byte.Pop_UInt16();
// // // //         result.GiveInsure = byte.Pop_Score();
// // // //         result.GiveCashBack = byte.Pop_Score();
// // // //         result.GiveARound = byte.Pop_Byte();
// // // //         result.GiveBRound = byte.Pop_Byte();
// // // //         result.szUserDataJson = byte.Pop_String(512);
// // // //         return result;
// // // //     }
// // // // }
// // // export class CMD_GetUserRewordResult {
// // //     public dwAllDayCount: number; //总天数（如果没有参与 此值为0）
// // //     public dwHaveGetDayCount: number;//已经领取的天数
// // //     public dwCanGetDayCount: number;//可以领取的天数
// // // 
// // //     public GiveInsure: number;  	//获得的余额奖励
// // //     public GiveCashBack: number; //获得的cashback奖励
// // //     public GiveARound: number; 	//获得的普通转盘个数
// // //     public GiveBRound: number;	//获得的钻石转盘个数
// // //     public szUserDataJson: string;		//获奖之后最新的用户全局动态（VIP等级 vip可领取状态 每日登录奖励 余额 cashaback 转盘次数 。。全部在此 ） 512
// // // 
// // //     public read(byte: MyByteArray): CMD_GetUserRewordResult {
// // //         var result: CMD_GetUserRewordResult = new CMD_GetUserRewordResult();
// // //         result.dwAllDayCount = byte.Pop_UInt16();
// // //         result.dwHaveGetDayCount = byte.Pop_UInt16();
// // //         result.dwCanGetDayCount = byte.Pop_UInt16();
// // // 
// // //         result.GiveInsure = byte.Pop_Score();
// // //         result.GiveCashBack = byte.Pop_Score();
// // //         result.GiveARound = byte.Pop_Byte();
// // //         result.GiveBRound = byte.Pop_Byte();
// // //         result.szUserDataJson = byte.Pop_String(512);
// // //         return result;
// // //     }
// // // }
// // // 
// // // // export class DBO_DayCardConfig{
// // // //     //活动相关
// // // // 	public  dwAllDayCount:number; //总天数（如果没有参与 此值为0）
// // // // 	public  dwHaveGetDayCount:number;//已经领取的天数
// // // // 	public  dwCanGetDayCount:number;//可以领取的天数
// // // // 	public  wCount:number;							//商品数量（商品信息解析对应下面结构体）
// // // //     public  dwGiveScore;//每日金币
// // // //     public  dwGiveCashBack;//每日cashback
// // // //     public  dwGiveARound;//每日普通转盘
// // // //     public  dwGiveBRound;//每日钻石转盘
// // // 
// // // //     public read(byte: MyByteArray): DBO_DayCardConfig {
// // // //         var result: DBO_DayCardConfig = new DBO_DayCardConfig();
// // // //         result.dwAllDayCount = byte.Pop_UInt16();
// // // //         result.dwHaveGetDayCount = byte.Pop_UInt16();
// // // //         result.dwCanGetDayCount = byte.Pop_UInt16();
// // // //         result.wCount = byte.Pop_UInt16();
// // // 
// // // //         result.dwGiveScore = byte.Pop_Score();
// // // //         result.dwGiveCashBack = byte.Pop_Score();
// // // //         result.dwGiveARound = byte.Pop_UInt16();
// // // //         result.dwGiveBRound = byte.Pop_UInt16();
// // // 
// // // //         return result;
// // // //     }
// // // // }
// // // export class tagDayCardItemGoldHead {
// // //     public Count: number; //配置个数
// // //     public read(byte: MyByteArray): tagDayCardItemGoldHead {
// // //         var result: tagDayCardItemGoldHead = new tagDayCardItemGoldHead();
// // //         result.Count = byte.Pop_Byte();
// // //         return result;
// // //     }
// // // }
// // // export class tagDayCardItemGold {
// // //     public ID;//ID
// // //     public cbCommodityType;//商品类型
// // //     public cbHaveBuy; //是否已经购买
// // //     public dwPrice;//价格
// // //     public dwOnceGetScore;//立即获得
// // //     public dwDayCount;//领取天数
// // //     public LeftTimeSec;//倒计时
// // //     public dwAllPersonCashBack;//总赠送
// // //     public dwDayGiveCashBack;//每日领取
// // //     public dwLastDayCashBack;//最后一日领取
// // //     public CommodityID: string;//商品ID
// // //     public read(byte: MyByteArray): tagDayCardItemGold {
// // //         var result: tagDayCardItemGold = new tagDayCardItemGold();
// // //         result.ID = byte.Pop_Byte();
// // //         result.cbCommodityType = byte.Pop_Byte();
// // //         result.cbHaveBuy = byte.Pop_Byte();
// // //         result.dwPrice = byte.Pop_UInt32();
// // //         result.dwOnceGetScore = byte.Pop_UInt32();
// // //         result.dwDayCount = byte.Pop_UInt16();
// // //         result.LeftTimeSec = byte.Pop_UInt32();
// // //         result.dwAllPersonCashBack = byte.Pop_Score();
// // //         result.dwDayGiveCashBack = byte.Pop_Score();
// // //         result.dwLastDayCashBack = byte.Pop_Score();
// // //         result.CommodityID = byte.Pop_String(33);
// // //         return result;
// // //     }
// // // }
// // // 
// // // export class tagDayCardItem {
// // //     //活动相关
// // //     public ID: number;
// // //     public cbCommodityType: number;
// // //     public dwPrice: number;//价格
// // //     public dwOnceGetScore: number;//立即获得
// // //     public dwDayCount: number;//领取天数
// // //     public dwGiveScore: number;//
// // //     public dwGiveCashBack: number;//每日cashback
// // //     public dwGiveARound: number;//每日普通转盘
// // //     public dwGiveBRound: number;//每日钻石转盘
// // //     public CommodityID: string;
// // // 
// // //     public read(byte: MyByteArray): tagDayCardItem {
// // //         var result: tagDayCardItem = new tagDayCardItem();
// // //         result.ID = byte.Pop_Byte();
// // //         result.cbCommodityType = byte.Pop_Byte();
// // //         result.dwPrice = byte.Pop_UInt32();
// // //         result.dwOnceGetScore = byte.Pop_UInt32();
// // //         result.dwDayCount = byte.Pop_UInt16();
// // //         result.dwGiveScore = byte.Pop_Score();
// // //         result.dwGiveCashBack = byte.Pop_Score();
// // //         result.dwGiveARound = byte.Pop_UInt16();
// // //         result.dwGiveBRound = byte.Pop_UInt16();
// // //         result.CommodityID = byte.Pop_String(33);
// // // 
// // //         return result;
// // //     }
// // // }
// // // 
// // // export class CMD_PlayOneRound {
// // //     public dwUserID: number;  //UserID可不传 ，服务端知道
// // //     public cbRoundType: number;
// // //     public lDataLenth: number = 5;
// // //     public toByteArray(): MyByteArray {
// // //         var result: MyByteArray = new MyByteArray();
// // //         result.createBuff(this.lDataLenth);
// // //         result.Append_UInt32(this.dwUserID);//string   //32
// // //         result.Append_Byte(this.cbRoundType);//string   //32
// // // 
// // //         return result;
// // //     }
// // // }
// // // export class CMD_UseRoundResultResult {
// // //     public RoundResultID: number; //转动奖区结果
// // //     public GiveScore: number;  	//获得的余额奖励
// // //     public GiveCashBack: number; //获得的cashback奖励
// // //     public GiveARound: number; 	//获得的普通转盘个数
// // //     public GiveBRound: number;	//获得的钻石转盘个数
// // //     public szUserDataJson: string;		//获奖之后最新的用户全局动态（VIP等级 vip可领取状态 每日登录奖励 余额 cashaback 转盘次数 。。全部在此，增加一个转盘结果 ） 512
// // //     public read(byte: MyByteArray): CMD_UseRoundResultResult {
// // //         var result: CMD_UseRoundResultResult = new CMD_UseRoundResultResult();
// // //         result.RoundResultID = byte.Pop_Byte();
// // //         result.GiveScore = byte.Pop_Score();
// // //         result.GiveCashBack = byte.Pop_Score();
// // //         result.GiveARound = byte.Pop_Byte();
// // //         result.GiveBRound = byte.Pop_Byte();
// // //         result.szUserDataJson = byte.Pop_String(512);
// // //         return result;
// // //     }
// // // }
// // // 
// // // export class CMD_CS_ShareChildUserList {
// // //     public dwUserID: number;  //UserID可不传 ，服务端知道
// // //     public PageIndex: number; //下线列表分页 页号 ，首次传1
// // //     public lDataLenth = 8;
// // //     public toByteArray(): MyByteArray {
// // //         var result: MyByteArray = new MyByteArray();
// // //         result.createBuff(this.lDataLenth);
// // //         result.Append_UInt32(this.dwUserID);//string   //32
// // //         result.Append_UInt32(this.PageIndex);//string   //32
// // // 
// // //         return result;
// // //     }
// // // }
// // // export class CMD_ShareDayCollectList {
// // //     public dwUserID: number; //领取类型  1 人头费 2充值奖励
// // //     public DaysCount: number;
// // //     public lDataLenth = 5;
// // //     public toByteArray(): MyByteArray {
// // //         var result: MyByteArray = new MyByteArray();
// // //         result.createBuff(this.lDataLenth);
// // //         result.Append_UInt32(this.dwUserID);//string   //32
// // //         result.Append_Byte(this.DaysCount);//string   //32
// // //         return result;
// // //     }
// // // }
// // // // export class CMD_SharePersonCollectList{
// // // //     public dwUserID:number; //领取类型  1 人头费 2充值奖励
// // // //     public lDataLenth = 4;
// // // //     public toByteArray():MyByteArray
// // // //     {
// // // //         var result:MyByteArray = new MyByteArray();
// // // //         result.createBuff(this.lDataLenth);
// // // //         result.Append_UInt32(this.dwUserID);//string   //32
// // // //         return result;
// // // //     }
// // // // }
// // // 
// // // export class CMD_GetShareRewordType {
// // //     // public dwUserID;
// // //     public cbRewordType; //领取类型  1 人头费 2充值奖励
// // //     public lDataLenth = 1;
// // //     public toByteArray(): MyByteArray {
// // //         var result: MyByteArray = new MyByteArray();
// // //         result.createBuff(this.lDataLenth);
// // //         // result.Append_UInt32(this.dwUserID);//string   //32
// // //         result.Append_Byte(this.cbRewordType);//string   //32
// // //         return result;
// // //     }
// // // }
// // // 
// // // export class DBO_ShareUserPageHeadGold {
// // //     public NeedRecharge: number;            //激活需充值
// // //     public SelfPersonReword: number;            //自己人头奖励
// // //     public ChildPersonReword: number;            //下线激活奖励
// // //     public SerialRewordRate: number;           //流水奖励比例
// // //     public AllChildCount: number;         //总人数
// // //     public AllValidCount: number;         //有效人数
// // //     public AllHistroyGetReword: number;      //总历史奖励
// // //     public MonthNewUser: number;      //本月新下线数量
// // //     public MonthNewReword: number;      //本月新下线奖励
// // //     public MonthOldUser: number;      //本月老下线数量
// // //     public MonthOldReword: number;      //本月老下线奖励
// // //     public CanWinthDraw: number;      //可提现
// // //     public wShareUrl: string;        //分享专属链接（分享url）
// // // 
// // //     public read(byte: MyByteArray): DBO_ShareUserPageHeadGold {
// // //         var result: DBO_ShareUserPageHeadGold = new DBO_ShareUserPageHeadGold();
// // //         result.NeedRecharge = byte.Pop_Score();
// // //         result.SelfPersonReword = byte.Pop_Score();
// // //         result.ChildPersonReword = byte.Pop_Score();
// // //         result.SerialRewordRate = byte.Pop_Score();
// // //         result.AllChildCount = byte.Pop_UInt16();
// // //         result.AllValidCount = byte.Pop_UInt16();
// // //         result.AllHistroyGetReword = byte.Pop_Score();
// // //         result.MonthNewUser = byte.Pop_UInt16();
// // //         result.MonthNewReword = byte.Pop_Score();
// // //         result.MonthOldUser = byte.Pop_UInt16();
// // //         result.MonthOldReword = byte.Pop_Score();
// // //         result.CanWinthDraw = byte.Pop_Score();
// // //         result.wShareUrl = byte.Pop_String(256);
// // //         return result;
// // //     }
// // // }
// // // //dayItemnun
// // // export class DBO_ShareDayCollectListHead {
// // //     public ItemCount: number;            //（配置项）人头奖励
// // //     public read(byte: MyByteArray): DBO_ShareDayCollectListHead {
// // //         var result: DBO_ShareDayCollectListHead = new DBO_ShareDayCollectListHead();
// // //         result.ItemCount = byte.Pop_Byte();
// // //         return result;
// // //     }
// // // }
// // // //
// // // export class tagShareDayCollectItem {
// // //     public szDate: string;//日期
// // //     public BonusTotal: number; //金额
// // //     public Referrals: number; //金额
// // //     public BetBonus: number; //金额
// // //     public read(byte: MyByteArray): tagShareDayCollectItem {
// // //         var result: tagShareDayCollectItem = new tagShareDayCollectItem();
// // //         result.szDate = byte.Pop_String(12);
// // //         result.BonusTotal = byte.Pop_Score();
// // //         result.Referrals = byte.Pop_Score();
// // //         result.BetBonus = byte.Pop_Score();
// // //         return result;
// // //     }
// // // }
// // // //down players
// // // export class DBO_SharePersonCollectListHead {
// // //     public ItemCount: number;            //（配置项）人头奖励
// // //     public read(byte: MyByteArray): DBO_SharePersonCollectListHead {
// // //         var result: DBO_SharePersonCollectListHead = new DBO_SharePersonCollectListHead();
// // //         result.ItemCount = byte.Pop_Byte();
// // //         return result;
// // //     }
// // // }
// // // export class tagSharePersonCollectItem {
// // //     public GameID: number;
// // //     public szNickName: string;//昵称
// // //     public Status: number;
// // //     public TodayBonus: number; //金额
// // //     public TotalBonus: number; //金额
// // //     public read(byte: MyByteArray): tagSharePersonCollectItem {
// // //         var result: tagSharePersonCollectItem = new tagSharePersonCollectItem();
// // //         result.GameID = byte.Pop_UInt32();
// // //         result.szNickName = byte.Pop_String(32);
// // //         result.Status = byte.Pop_Byte();
// // //         result.TodayBonus = byte.Pop_Score();
// // //         result.TotalBonus = byte.Pop_Score();
// // //         return result;
// // //     }
// // // }
// // // 
// // // export class DBO_PDDPageInfo {
// // // 
// // //     public WillGetScore: number;//预备提现
// // //     public CanWithDraw: number;//0 不可提 1可提
// // //     public szShareUrl: string;//分享链接
// // // 
// // //     public read(byte: MyByteArray): DBO_PDDPageInfo {
// // //         var result: DBO_PDDPageInfo = new DBO_PDDPageInfo();
// // //         result.WillGetScore = byte.Pop_Score();
// // //         result.CanWithDraw = byte.Pop_Byte();
// // //         result.szShareUrl = byte.Pop_String(256);
// // //         return result;
// // //     }
// // // }
// // // export class DBO_SharePddChildListHead {
// // //     public ItemCount: number;
// // //     public read(byte: MyByteArray): DBO_SharePddChildListHead {
// // //         var result: DBO_SharePddChildListHead = new DBO_SharePddChildListHead();
// // //         result.ItemCount = byte.Pop_Byte();
// // //         return result;
// // //     }
// // // }
// // // export class tagSharePddChildItem {
// // //     public GameID: number;
// // //     public szNickName: string;//昵称
// // //     public Status: number;//0 无效 1激活
// // //     public Bonus: number; //金额
// // //     public szTime: string;//时间
// // //     public read(byte: MyByteArray): tagSharePddChildItem {
// // //         var result: tagSharePddChildItem = new tagSharePddChildItem();
// // //         result.GameID = byte.Pop_UInt32();
// // //         result.szNickName = byte.Pop_String(32);
// // //         result.Status = byte.Pop_Byte();
// // //         result.Bonus = byte.Pop_Score();
// // //         result.szTime = byte.Pop_String(16);
// // //         return result;
// // //     }
// // // }
// // // 
// // // export class DBO_ShareWithDrawResult {
// // //     public GetWithDraw: number;//获取的提现金额
// // //     public szContent: string;  //描述提示内容
// // //     public read(byte: MyByteArray): DBO_ShareWithDrawResult {
// // //         var result: DBO_ShareWithDrawResult = new DBO_ShareWithDrawResult();
// // //         result.GetWithDraw = byte.Pop_Score();
// // //         result.szContent = byte.Pop_String(256);
// // //         return result;
// // //     }
// // // };
// // // export class DBO_PDDWithDrawResult {
// // //     public GetWithDraw: number;//获取的提现金额
// // //     public szContent: string;  //描述提示内容
// // //     public read(byte: MyByteArray): DBO_PDDWithDrawResult {
// // //         var result: DBO_PDDWithDrawResult = new DBO_PDDWithDrawResult();
// // //         result.GetWithDraw = byte.Pop_Score();
// // //         result.szContent = byte.Pop_String(256);
// // //         return result;
// // //     }
// // // };
// // // 
// // // export class DBO_ShareUserPageHead {
// // //     // public wCount:number;				   //发送列表数量（个体信息参靠以下结构体）
// // // 
// // //     public PersonGive: number;            //（配置项）人头奖励
// // //     public PayGiveRate: number;           //（配置项）充值奖励比例
// // //     public AllChildCount: number;         //（统计汇总）总人数
// // //     public AllValidCount: number;         //（统计汇总）有效人数
// // //     public AllHistroyGetReword: number;    //（统计汇总）总历史领取
// // //     public ValiadSerieal: number;    //有效流水达标
// // //     public ValiadPay: number;           //有效充值达标
// // //     public PersonRewordStep;      //记录已领取人头数节点
// // //     public PayRewordStep;      //记录已领取充值节点
// // //     public PersonTarget;        //人数目标节点（也就是需要绘制目标角标的节点），中间有节点可能玩家没进来领取，但是可领取状态，也就是说 
// // //     public PayTarget;      //充值目标节点（同上）
// // // 
// // //     public szPersonNodes: string; //人头进度节点
// // //     public szPayNodes: string; //充值进度节点
// // //     public szPersonTargetNote: string;//人头进度目标描述（目标节点的角标显示内容）
// // //     public szPayTargetNote: string;        //充值进度目标描述（目标节点的角标显示内容
// // // 
// // //     public wShareUrl: string;        //（配置项）分享专属链接
// // // 
// // // 
// // // 
// // // 
// // //     public read(byte: MyByteArray): DBO_ShareUserPageHead {
// // //         var result: DBO_ShareUserPageHead = new DBO_ShareUserPageHead();
// // //         // result.wCount = byte.Pop_UInt16();
// // //         result.PersonGive = byte.Pop_UInt16();
// // //         result.PayGiveRate = byte.Pop_Score();
// // //         // result.wPageCount = byte.Pop_UInt16();
// // //         result.AllChildCount = byte.Pop_UInt16();
// // //         result.AllValidCount = byte.Pop_UInt16();
// // //         result.AllHistroyGetReword = byte.Pop_Score();
// // //         result.ValiadSerieal = byte.Pop_Score();
// // //         result.ValiadPay = byte.Pop_Score();
// // //         result.PersonRewordStep = byte.Pop_UInt32();
// // //         result.PayRewordStep = byte.Pop_UInt32();
// // //         result.PersonTarget = byte.Pop_UInt32();
// // //         result.PayTarget = byte.Pop_UInt32();
// // // 
// // //         result.szPersonNodes = byte.Pop_String(256);
// // //         result.szPayNodes = byte.Pop_String(256);
// // //         result.szPersonTargetNote = byte.Pop_String(256);
// // //         result.szPayTargetNote = byte.Pop_String(256);
// // //         result.wShareUrl = byte.Pop_String(256);
// // // 
// // //         // result.WillGetPersonReword = byte.Pop_UInt32();
// // //         // result.WillGetPayReword = byte.Pop_UInt32();
// // //         return result;
// // //     }
// // // }
// // // //分享领取
// // // export class CMD_GetShareRewordResult {
// // //     public GetType: number;
// // //     public GiveScore: number;  	//获得的余额奖励
// // //     public GiveCashBack: number; //获得的cashback奖励
// // //     public GiveARound: number; 	//获得的普通转盘个数
// // //     public GiveBRound: number;	//获得的钻石转盘个数
// // //     public szUserDataJson: string;		//获奖之后最新的用户全局动态（VIP等级 vip可领取状态 每日登录奖励 余额 cashaback 转盘次数 。。全部在此，增加一个转盘结果 ） 512
// // //     public read(byte: MyByteArray): CMD_GetShareRewordResult {
// // //         var result: CMD_GetShareRewordResult = new CMD_GetShareRewordResult();
// // //         result.GetType = byte.Pop_Byte();
// // //         result.GiveScore = byte.Pop_Score();
// // //         result.GiveCashBack = byte.Pop_Score();
// // //         result.GiveARound = byte.Pop_Byte();
// // //         result.GiveBRound = byte.Pop_Byte();
// // //         result.szUserDataJson = byte.Pop_String(512);
// // //         return result;
// // //     }
// // // }
// // // 
// // // //
// // // export class tagShareChildItem {
// // //     //活动相关
// // //     public dwGameID: number;//GameID
// // //     public dwHistroyReword: number;//历史返佣
// // //     public dwWillReword: number;//当前可领返佣
// // //     public szNickName: string;//昵称
// // //     public read(byte: MyByteArray): tagShareChildItem {
// // //         var result: tagShareChildItem = new tagShareChildItem();
// // //         result.dwGameID = byte.Pop_UInt32();
// // //         result.dwHistroyReword = byte.Pop_Score();
// // //         result.dwWillReword = byte.Pop_Score();
// // //         result.szNickName = byte.Pop_String(32);
// // //         return result;
// // //     }
// // // }
// // // 
// // // export class CMD_UserRoundGameConfigResult {
// // //     public NormalCount; //普通转盘奖区数据个数
// // //     public DimondCount; //钻石转盘奖区数据个数
// // // 
// // //     public read(byte: MyByteArray): CMD_UserRoundGameConfigResult {
// // //         var result: CMD_UserRoundGameConfigResult = new CMD_UserRoundGameConfigResult();
// // //         result.NormalCount = byte.Pop_Byte();
// // //         result.DimondCount = byte.Pop_Byte();
// // //         return result;
// // //     }
// // // }
// // // 
// // // export class tagRoundCofigItem {
// // //     public RoundType; //1 普通转盘 2钻石转盘
// // //     public AreaID;	//奖区
// // //     public RewordType; //奖品类型 1 现金 2 cashback
// // //     public RewordNum;// 数额
// // // 
// // //     public read(byte: MyByteArray): tagRoundCofigItem {
// // //         var result: tagRoundCofigItem = new tagRoundCofigItem();
// // //         result.RoundType = byte.Pop_Byte();
// // //         result.AreaID = byte.Pop_Byte();
// // //         result.RewordType = byte.Pop_Byte();
// // //         result.RewordNum = byte.Pop_UInt16();
// // //         return result;
// // //     }
// // // }
// // // 
// // // //////新转盘
// // // export class CMD_TurnTableInfoResult {
// // //     public CurTurnTableCount: number;  //当前转盘剩余次数
// // //     public TableItemCount: number;//转盘奖区数
// // //     public PayAmount: number;
// // //     public NeedRecharge: number;
// // //     public szCurTurnTableKey: string;	//当前转盘key
// // //     public szStepRecharge: string;
// // //     public szTargetStep: string;//下个目标
// // //     public szRechargeRateconf: string;//分开;
// // // 
// // //     public read(byte: MyByteArray): CMD_TurnTableInfoResult {
// // //         var result: CMD_TurnTableInfoResult = new CMD_TurnTableInfoResult();
// // //         result.CurTurnTableCount = byte.Pop_Byte();
// // //         result.TableItemCount = byte.Pop_Byte();
// // //         result.PayAmount = byte.Pop_Score();
// // //         result.NeedRecharge = byte.Pop_Score();
// // //         result.szCurTurnTableKey = byte.Pop_String(32);
// // //         result.szStepRecharge = byte.Pop_String(128);
// // //         result.szTargetStep = byte.Pop_String(32);
// // //         result.szRechargeRateconf = byte.Pop_String(64);
// // //         return result;
// // //     }
// // // }
// // // export class turntableInfo {
// // //     public awardType: number;
// // //     public lottery: number;
// // //     public valid: boolean;
// // // }
// // // export class tagRoundCofigItemNew {
// // //     public AreaID;	//奖区
// // //     public cash;
// // //     public bonus;
// // // 
// // //     public read(byte: MyByteArray): tagRoundCofigItemNew {
// // //         var result: tagRoundCofigItemNew = new tagRoundCofigItemNew();
// // //         result.AreaID = byte.Pop_Byte();
// // //         result.cash = byte.Pop_Byte();
// // //         result.bonus = byte.Pop_UInt16();
// // //         return result;
// // //     }
// // // }
// // // export class CMD_PlayTurnTable {
// // //     public dwUserID: number;  //UserID可不传 ，服务端知道
// // //     public TurnTableKey: string;
// // //     public lDataLenth = 4 + 64;
// // //     public toByteArray(): MyByteArray {
// // //         var result: MyByteArray = new MyByteArray();
// // //         result.createBuff(this.lDataLenth);
// // //         result.Append_UInt32(this.dwUserID);//string   //32
// // //         result.Append_UTF16le(this.TurnTableKey, 32);//string   //32
// // // 
// // //         return result;
// // //     }
// // // }
// // // export class CMD_PlayTurnTableResult {
// // //     public dwUserID;
// // //     public cbAreaID;//获奖区域索引
// // // 
// // //     public Score; //更新后的财富
// // //     public Insure;//更新后的财富
// // //     // public UserBanlance;//更新后的财富
// // //     public CashBack;//更新后的财富
// // //     public CanCashBack;//更新后的财富
// // // 
// // //     public GiveScore;//奖励金币
// // //     public GiveCashBack;//奖励CashBack
// // //     public LeftTimes;//次数
// // //     public read(byte: MyByteArray): CMD_PlayTurnTableResult {
// // //         var result: CMD_PlayTurnTableResult = new CMD_PlayTurnTableResult();
// // //         result.dwUserID = byte.Pop_UInt32();
// // //         result.cbAreaID = byte.Pop_Byte();
// // //         result.Score = byte.Pop_Score();
// // //         result.Insure = byte.Pop_Score();
// // //         // result.UserBanlance = byte.Pop_Score();
// // //         result.CashBack = byte.Pop_Score();
// // //         result.CanCashBack = byte.Pop_Score();
// // //         result.GiveScore = byte.Pop_Score();
// // //         result.GiveCashBack = byte.Pop_Score();
// // //         result.LeftTimes = byte.Pop_Byte();
// // //         return result;
// // //     }
// // // }
// // // 
// // // ////商品//////
// // // export class CMD_UserRechargeConfigResult {
// // //     public PayCount: number;//首充
// // //     public Count: number;//商品个数
// // // 
// // //     public read(byte: MyByteArray): CMD_UserRechargeConfigResult {
// // //         var result: CMD_UserRechargeConfigResult = new CMD_UserRechargeConfigResult();
// // //         result.PayCount = byte.Pop_UInt16();
// // //         result.Count = byte.Pop_Byte();
// // //         return result;
// // //     }
// // // }
// // // 
// // // export class tagRechargeConfig {
// // //     public ID: number;
// // //     public cbCommodityType: number;//商品类型
// // //     public cbPrice: number; //价格
// // //     public cbAmount: number;
// // //     public NormalGive: number;//默认赠送百分比
// // //     public FirstGive: number;//首充赠送百分比
// // //     public cbCommodityID: string;	//商品ID					
// // // 
// // // 
// // //     public read(byte: MyByteArray): tagRechargeConfig {
// // //         var result: tagRechargeConfig = new tagRechargeConfig();
// // //         result.ID = byte.Pop_Byte();
// // //         result.cbCommodityType = byte.Pop_Byte();
// // //         result.cbPrice = byte.Pop_Int32();
// // //         result.cbAmount = byte.Pop_Int32();
// // //         result.NormalGive = byte.Pop_Score();
// // //         result.FirstGive = byte.Pop_Score();
// // //         result.cbCommodityID = byte.Pop_String(33);
// // // 
// // //         return result;
// // //     }
// // // }
// // // 
// // // //签到状态
// // // export class CMD_CheckInInfo {
// // //     public SigninAllDays: number;//
// // //     public wSeriesDate: number;	//					
// // //     public bTodayChecked: boolean; //
// // //     public SinginHistroy: string; //
// // // 
// // //     public read(byte: MyByteArray): CMD_CheckInInfo {
// // //         var result: CMD_CheckInInfo = new CMD_CheckInInfo();
// // //         result.SigninAllDays = byte.Pop_Byte();
// // //         result.wSeriesDate = byte.Pop_UInt16();
// // //         result.bTodayChecked = byte.Pop_Boolean();
// // //         result.SinginHistroy = byte.Pop_String(128);
// // //         return result;
// // //     }
// // // }
// // // //签到
// // // export class CMD_CheckInResult {
// // //     public bSuccessed: boolean;							//成功标识
// // //     //赠送奖品
// // //     public GiveScore: number;
// // //     public GiveCashBack: number;
// // //     public GiveARound: number;
// // //     public GiveBRound: number;
// // //     public szUserDataJson: string;		//获奖之后最新的用户全局动态（VIP等级 vip可领取状态 每日登录奖励 余额 cashaback 转盘次数 。。全部在此 ） 512
// // //     public szNotifyContent: string;				//提示内容
// // // 
// // //     public read(byte: MyByteArray): CMD_CheckInResult {
// // //         var result: CMD_CheckInResult = new CMD_CheckInResult();
// // //         result.bSuccessed = byte.Pop_Boolean();
// // //         result.GiveScore = byte.Pop_Score();
// // //         result.GiveCashBack = byte.Pop_Score();
// // //         result.GiveARound = byte.Pop_Byte();
// // //         result.GiveBRound = byte.Pop_Byte();
// // //         result.szUserDataJson = byte.Pop_String(512);
// // //         result.szNotifyContent = byte.Pop_String(128);
// // //         return result;
// // //     }
// // // }
// // // 
// // // export class CMD_CashBack {
// // //     //赠送奖品
// // //     public GiveScore: number;
// // //     public GiveCashBack: number;
// // //     public GiveARound: number;
// // //     public GiveBRound: number;
// // //     public szUserDataJson: string;		//获奖之后最新的用户全局动态（VIP等级 vip可领取状态 每日登录奖励 余额 cashaback 转盘次数 。。全部在此 ） 512
// // //     public szNotifyContent: string;				//提示内容
// // // 
// // //     public read(byte: MyByteArray): CMD_CashBack {
// // //         var result: CMD_CashBack = new CMD_CashBack();
// // //         result.GiveScore = byte.Pop_Score();
// // //         result.GiveCashBack = byte.Pop_Score();
// // //         result.GiveARound = byte.Pop_Byte();
// // //         result.GiveBRound = byte.Pop_Byte();
// // //         result.szUserDataJson = byte.Pop_String(512);
// // //         result.szNotifyContent = byte.Pop_String(128);
// // //         return result;
// // //     }
// // // }
// // // 
// // // export class CMD_GetUserTransferInfo {
// // //     public Score;
// // //     public Insure;
// // //     // public DayTransferLimit; //每日转出额度上限
// // //     // public DayReceiveLimit;// 每日转入额度上限
// // //     // public TodayTransfer;//今日已转出
// // //     // public TodayReceive;//今日已转入
// // //     public read(byte: MyByteArray): CMD_GetUserTransferInfo {
// // //         var result: CMD_GetUserTransferInfo = new CMD_GetUserTransferInfo();
// // //         result.Score = byte.Pop_Score();
// // //         result.Insure = byte.Pop_Score();
// // //         // result.DayTransferLimit = byte.Pop_Score();
// // //         // result.DayReceiveLimit = byte.Pop_Score();
// // //         // result.TodayTransfer = byte.Pop_Score();
// // //         // result.TodayReceive = byte.Pop_Score();
// // //         return result;
// // //     }
// // // }
// // // export class DBO_TransferOrderListHead {
// // //     public AllItemCount;         //总条数
// // //     public AllPageCount;         //总页数
// // //     public CurPageCount;  //本次发送条数（用于取尾部分结构体个数）
// // //     public read(byte: MyByteArray): DBO_TransferOrderListHead {
// // //         var result: DBO_TransferOrderListHead = new DBO_TransferOrderListHead();
// // //         result.AllItemCount = byte.Pop_UInt16();
// // //         result.AllPageCount = byte.Pop_UInt16();
// // //         result.CurPageCount = byte.Pop_Byte();
// // //         return result;
// // //     }
// // // }
// // // export class tagTransferChildItem {
// // //     public dwGameID;//目标GameID
// // //     public szNickName: string;//昵称
// // //     public Score; //金额
// // //     public Status; //状态 0 处理中 1 失败 2成功
// // //     public szTime: string;//时间
// // //     public read(byte: MyByteArray): tagTransferChildItem {
// // //         var result: tagTransferChildItem = new tagTransferChildItem();
// // //         result.dwGameID = byte.Pop_UInt32();
// // //         result.szNickName = byte.Pop_String(32);
// // //         result.Score = byte.Pop_Score();
// // //         result.Status = byte.Pop_Byte();
// // //         result.szTime = byte.Pop_String(33);
// // //         return result;
// // //     }
// // // }
// // // 
// // // export class CMD_Transfer {
// // //     public dwTargetGameID;	//目标用户GameID
// // //     public Score; //金额
// // //     public lDataLenth = 12;
// // //     public toByteArray(): MyByteArray {
// // //         var result: MyByteArray = new MyByteArray();
// // //         result.createBuff(this.lDataLenth);
// // //         result.Append_UInt32(this.dwTargetGameID);
// // //         // result.Append_UInt32(this.Score);
// // //         result.AddJet_Score(this.Score);
// // //         return result;
// // //     }
// // // }
// // // // export class CMD_TransferOrderList{
// // // //     public dwUserID;  //不用赋值
// // // // 	public PageIndex;//第几页 初始化时传1
// // // //     public OrderType;
// // // 
// // // //     public lDataLenth = 9;
// // // //     public toByteArray():MyByteArray
// // // //     {
// // // //         var result:MyByteArray = new MyByteArray();
// // // //         result.createBuff(this.lDataLenth);
// // // //         result.Append_UInt32(this.dwUserID);
// // // //         // result.Append_UInt32(this.Score);
// // // //         result.Append_UInt32(this.PageIndex);
// // // //         result.Append_Byte(this.OrderType);
// // // //         return result;
// // // //     }
// // // // }
// // // 
// // // // export class CMD_TransferResult{
// // // //     public Score;
// // // // 	public Insure;
// // // // 	// public DayTransferLimit; //每日转出额度上限
// // // // 	// public DayReceiveLimit;// 每日转入额度上限
// // // // 	// public TodayTransfer;//今日已转出
// // // // 	// public TodayReceive;//今日已转入
// // // 
// // // //     public read(byte: MyByteArray): CMD_TransferResult {
// // // //         var result: CMD_TransferResult = new CMD_TransferResult();
// // // //         result.Score = byte.Pop_Score();
// // // //         result.Insure = byte.Pop_Score();
// // // //         // result.DayTransferLimit = byte.Pop_Score();
// // // //         // result.DayReceiveLimit = byte.Pop_Score();
// // // //         // result.TodayTransfer = byte.Pop_Score();
// // // //         // result.TodayReceive = byte.Pop_Score();
// // // //         return result;
// // // //     }
// // // // }
// // // export class DBO_CashOutOrderListHead {
// // //     public AllItemCount: number;
// // //     public read(byte: MyByteArray): DBO_CashOutOrderListHead {
// // //         var result: DBO_CashOutOrderListHead = new DBO_CashOutOrderListHead();
// // //         result.AllItemCount = byte.Pop_Byte();
// // //         return result;
// // //     }
// // // }
// // // export class tagCashOutChildItem {
// // //     public Score: number; //金额
// // //     public szNickName: string;//昵称
// // //     public szAccountNo: string;//账号
// // //     public szStatus: string;//状态
// // //     public szTime: string;//时间
// // //     public read(byte: MyByteArray): tagCashOutChildItem {
// // //         var result: tagCashOutChildItem = new tagCashOutChildItem();
// // //         result.Score = byte.Pop_Score();
// // //         result.szNickName = byte.Pop_String(32);
// // //         result.szAccountNo = byte.Pop_String(32);
// // //         result.szStatus = byte.Pop_String(12);
// // //         result.szTime = byte.Pop_String(33);
// // //         return result;
// // //     }
// // // }
// // // 
// // // export class CMD_LoadEveryDayReword {
// // //     public dwUserID;	//目标用户GameID
// // //     public OperType; //金额
// // //     public cbAutoRequst;
// // //     public lDataLenth = 6;
// // //     public toByteArray(): MyByteArray {
// // //         var result: MyByteArray = new MyByteArray();
// // //         result.createBuff(this.lDataLenth);
// // //         result.Append_UInt32(this.dwUserID);
// // //         result.Append_Byte(this.OperType);
// // //         result.Append_Byte(this.cbAutoRequst);
// // //         return result;
// // //     }
// // // }
// // // export class CMD_LoadEveryDayLogonReword {
// // //     public WillGetCashBack: number;//可领取的cashback，（每次显示大厅时拉取）如果值大于0 自动弹出，让用户手动领取，如果值为0 则不弹出。除非提供了手动呼出此界面，则显示倒计时
// // //     public LeftSecond: number;//剩余时间 秒数 客户端格式化为 00:00:00
// // //     public CanShowWindow: number;
// // //     public read(byte: MyByteArray): CMD_LoadEveryDayLogonReword {
// // //         var result: CMD_LoadEveryDayLogonReword = new CMD_LoadEveryDayLogonReword();
// // //         result.WillGetCashBack = byte.Pop_Score();
// // //         result.LeftSecond = byte.Pop_UInt32();
// // //         result.CanShowWindow = byte.Pop_Byte();
// // //         return result;
// // //     }
// // // }
// // // export class SUB_GIVE_REVRYDAY_LOGONREWORD {
// // //     public RewordCashBack: number;//获得的cashback
// // //     public CanCashBack;
// // //     public CashBack;
// // //     public read(byte: MyByteArray): SUB_GIVE_REVRYDAY_LOGONREWORD {
// // //         var result: SUB_GIVE_REVRYDAY_LOGONREWORD = new SUB_GIVE_REVRYDAY_LOGONREWORD();
// // //         result.RewordCashBack = byte.Pop_Score();
// // //         result.CanCashBack = byte.Pop_Score();
// // //         result.CashBack = byte.Pop_Score();
// // //         return result;
// // //     }
// // // }
// // // 
// // // // // new------------------------
// // // // export class CMD_LoginGameMsg {
// // // //     public m_kindId: number;
// // // //     public m_kindVersion = 101122049;
// // // //     public m_deviceType = 0x10;
// // // //     public m_userID;
// // // //     public szDynamicPass;
// // // //     public szRoomPasswd = "";
// // // //     public szMachine;
// // // 
// // // 
// // // 
// // // //     public toByteArray(): MyByteArray {
// // // //         var result: MyByteArray = new MyByteArray();
// // // //         result.createBuff(213);
// // // 
// // // //         result.Append_UInt16(this.m_kindId);
// // // //         result.Append_UInt32(this.m_kindVersion);
// // // //         result.Append_Byte(this.m_deviceType);
// // // //         //这个字段不知道 是啥？
// // // //         result.Append_UInt16(0x0011);
// // // //         result.Append_UInt16(255);
// // // 
// // // //         result.Append_UInt32(this.m_userID);
// // // //         result.Append_String_new(this.szDynamicPass, 33);
// // // //         result.Append_String_new(this.szRoomPasswd, 33);
// // // //         result.Append_String_new(this.szMachine, 33);
// // // 
// // // //         return result;
// // // 
// // // //     }
// // // // }
