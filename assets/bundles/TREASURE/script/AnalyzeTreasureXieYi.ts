import { _decorator, Component } from 'cc';
// import { GameProtocol } from './TreasureGameProtocol';
// import { Global } from '..\..\..\Lobby\scripts\Base\Helper\Global';
// import { BaseDefine } from '..\..\..\Lobby\scripts\Base\Define\BaseDefine';
const { ccclass } = _decorator;

// @ccclass('AnalyzeTreasureXieYi')
// export class AnalyzeTreasureXieYi extends Component {

//     public static analyzeData = m;
//     public static switch = s) {;
//     public static case GameProtocol.SUB_S_REBACK_LOTTERY = {//游戏开始;
//     public static return this.analyze_GameResult = dataview);;
//     public static } = };
//     public static break; = break;;
//     public static case GameProtocol.SUB_S_JACKPOT_RESET = { //下注;
//     public static return this.analyze_Jackpot = dataview);;
//     public static case GameProtocol.SUB_S_SEND_CONTROL_INFO = {;
//     public static return this.analyze_ControlInfo = dataview);;
//     public static default = ;
//     public static return null; = return null;;
//     public static }, = },;
//     public static analyze_GameConfig = dataview) {//游戏状态;
//     public static var dataList = {}; = var dataList = {};;
//     public static dataview.pos = 0; = dataview.pos = 0;;
//     public static dataList.nJetton = []; = dataList.nJetton = [];;
//     public static for = let i = 0;i < 5; ++i);
//     public static dataList.nJetton[i] = Global.GetInt32 = dataview);//筹码配置;
//     public static dataList.lJackPot = []; = dataList.lJackPot = [];;
//     public static dataList.lJackPot[i] = Global.GetUint64 = dataview);;
//     public static return dataList; = return dataList;;
//     public static analyze_GameResult = dataview) {;
//     public static dataList.m_chair_id = Global.GetInt8 = dataview);;
//     public static dataList.m_chip_size = Global.GetInt32 = dataview);;
//     public static dataList.m_desk_data = []; = dataList.m_desk_data = [];;
//     public static dataList.m_desk_data[i] = []; = dataList.m_desk_data[i] = [];;
//     public static dataList.m_desk_data[i][j] = Global.GetInt8 = dataview);;
//     public static dataList.m_is_berserk = Global.GetInt8 = dataview);;
//     public static dataList.m_berserk_times = Global.GetInt32 = dataview);;
//     public static dataList.m_berserk_data = []; = dataList.m_berserk_data = [];;
//     public static dataList.m_berserk_data[i] = Global.GetInt8 = dataview);;
//     public static dataList.m_line_count = Global.GetInt8 = dataview);;
//     public static dataList.m_line_id = []; = dataList.m_line_id = [];;
//     public static dataList.m_line_id[i] = Global.GetInt8 = dataview);;
//     public static dataList.m_line_size = []; = dataList.m_line_size = [];;
//     public static dataList.m_line_size[i] = Global.GetInt8 = dataview);;
//     public static dataList.m_line_icon = []; = dataList.m_line_icon = [];;
//     public static dataList.m_line_icon[i] = Global.GetInt8 = dataview);;
//     public static dataList.m_line_times = []; = dataList.m_line_times = [];;
//     public static dataList.m_line_times[i] = Global.GetInt8 = dataview);;
//     public static dataList.m_kongming = Global.GetInt8 = dataview);;
//     public static dataList.m_ruyi = Global.GetInt8 = dataview);;
//     public static dataList.m_lottery_size = Global.unify = Global.GetUint64;
//     public static dataList.m_deposit_lotttery = Global.unify = Global.GetUint64;
//     public static dataList.m_small_lottery = Global.unify = Global.GetUint64;
//     public static dataList.lCurScore = Global.unify = Global.GetUint64;
//     public static dataList.cbFreeTime = Global.GetInt8 = dataview);;
//     public static dataList.cbFreeAdd = Global.GetInt8 = dataview);;
//     public static analyze_Jackpot = dataview) {;
//     public static dataList.lJackPot[i] = Global.unify = Global.GetUint64;
//     public static analyze_ControlInfo = dataview) {;
//     public static let data = {}; = let data = {};;
//     public static data.RoomSha = Global.GetInt16 = dataview);                           // WORD 房间杀率;
//     public static data.RoomWin = Global.GetInt16 = dataview);                           // WORD 系统赢;
//     public static data.RoomLost = Global.GetInt16 = dataview);                          // WORD 系统输;
//     public static data.RoomSuiRate = Global.GetInt16 = dataview);                       // WORD 当前随到;
//     public static data.RoomResult = Global.GetInt8 = dataview);                         // BYTE 控制结果 0无控制  1系统赢  2系统输;
//     public static data.QunState = Global.GetInt8 = dataview);                           // BYTE 是否需要判断控制 0不需要1需要;
//     public static data.QunStock = Global.unify = Global.Read2ll;
//     public static data.IsDanKong = Global.GetInt8 = dataview);                          // BYTE 单控是否生效 1是;
//     public static data.DanRate = Global.GetInt16 = dataview);                           // WORD 单控概率;
//     public static data.DanStocks = Global.unify = Global.GetInt32;
//     public static data.DanSuiRate = Global.GetInt16 = dataview);                        // WORD 单控随机值;
//     public static data.DanType = Global.GetInt8 = dataview);                            // BYTE 控制结果0无控制 1控制系统赢 2控制系统输;
//     public static data.DanMinBet = Global.unify = Global.GetInt32;
//     public static data.cbControlValue = Global.GetInt8 = dataview);;
//     public static return data; = return data;;
//     public static analyze_Record = dataview) {;
//     public static dataList.nBet = Global.GetInt32 = dataview);;
//     public static dataList.nWinLost = Global.GetInt32 = dataview);;
//     public static dataList.nTime = Global.GetInt32 = dataview);;
//     public static analyze_JackpotRecord = dataview) {;
//     public static dataList.cbType = Global.GetInt8 = dataview);;
//     public static dataList.cbFaceID = Global.GetInt8 = dataview);;
//     public static dataList.lLotteryMoney = Global.GetInt32 = dataview);;
//     public static dataList.szNickName = Global.Read2Char = dataview;

//     start () {
//     }

// }


/**
 * 注意：已把原脚本注释，由于脚本变动过大，转换的时候可能有遗落，需要自行手动转换
 */
// var GameProtocol = require("TreasureGameProtocol")
// var Global = require("Global")
// var BaseDefine = require("BaseDefine")
// cc.Class({
//     extends: cc.Component,
// 
//     properties: {
// 
//     },
// 
//     statics: {
//         analyzeData(m, s, dataview) {
//             switch (s) {
//                 case GameProtocol.SUB_S_REBACK_LOTTERY: {//游戏开始
//                         return this.analyze_GameResult(dataview);   
//                     }
//                     break;
//                 case GameProtocol.SUB_S_JACKPOT_RESET: { //下注
//                         return this.analyze_Jackpot(dataview); 
//                     }
//                     break;  
//                 case GameProtocol.SUB_S_SEND_CONTROL_INFO: {
//                         return this.analyze_ControlInfo(dataview); 
//                     }
//                     break;  
//                 default:
//                     break;
//             }
//             return null;
//         },
// 
//         analyze_GameConfig(dataview) {//游戏状态
//             var dataList = {};
//             dataview.pos = 0;
// 
//             // dataList.lCurScore = Global.unify(Global.GetUint64(dataview));
//             // dataList.lEnterScore = Global.unify(Global.GetUint64(dataview));
// 
//             // dataList.nMinJetton = Global.GetInt32(dataview);
//             // dataList.nMaxJetton = Global.GetInt32(dataview);
// 
//             dataList.nJetton = [];
//             for(let i = 0;i< GameProtocol.LUCKMAN_LIST_LENGTH;i++){
//                 dataList.nJetton[i] = Global.GetInt32(dataview);//筹码配置
//             }
// 
//             dataList.lJackPot = [];
//             for(let i = 0;i < 5; ++i)
//                 dataList.lJackPot[i] = Global.GetUint64(dataview);
//             // for(let i = 0;i< GameProtocol.LUCKMAN_LIST_LENGTH;i++){
//             //     dataList.szLuckymanList[i] = Global.Read2Char(dataview, 32);
//             // }
// 
//             return dataList;
//         },
// 
//         analyze_GameResult(dataview) {
//             // Global.print(dataview);
//             var dataList = {};
//             dataview.pos = 0;
// 
//             dataList.m_chair_id = Global.GetInt8(dataview);
//             dataList.m_chip_size = Global.GetInt32(dataview);
// 
//             dataList.m_desk_data = [];
//             for(let i = 0;i< GameProtocol.MAX_ROW_NUM;i++){
//                 dataList.m_desk_data[i] = [];
//                 for(let j = 0; j < GameProtocol.MAX_COL_NUM; ++j) {
//                     dataList.m_desk_data[i][j] = Global.GetInt8(dataview);
//                 }
//             }
//             dataList.m_is_berserk = Global.GetInt8(dataview);
//             dataList.m_berserk_times = Global.GetInt32(dataview);
//             dataList.m_berserk_data = [];
//             for(let i = 0;i< GameProtocol.MAX_ROW_NUM;i++){
//                 dataList.m_berserk_data[i] = Global.GetInt8(dataview);
//             }
// 
//             dataList.m_line_count = Global.GetInt8(dataview);
// 
//             dataList.m_line_id = [];
//             for(let i = 0;i< GameProtocol.MAX_LINE_COUNT;i++){
//                 dataList.m_line_id[i] = Global.GetInt8(dataview);
//             }
//             dataList.m_line_size = [];
//             for(let i = 0;i< GameProtocol.MAX_LINE_COUNT;i++){
//                 dataList.m_line_size[i] = Global.GetInt8(dataview);
//             }
//             dataList.m_line_icon = [];
//             for(let i = 0;i< GameProtocol.MAX_LINE_COUNT;i++){
//                 dataList.m_line_icon[i] = Global.GetInt8(dataview);
//             }
//             dataList.m_line_times = [];
//             for(let i = 0;i< GameProtocol.MAX_LINE_COUNT;i++){
//                 dataList.m_line_times[i] = Global.GetInt8(dataview);
//             }
// 
//             dataList.m_kongming = Global.GetInt8(dataview);
//             dataList.m_ruyi = Global.GetInt8(dataview);
// 
//             dataList.m_lottery_size = Global.unify(Global.GetUint64(dataview));
//             dataList.m_deposit_lotttery = Global.unify(Global.GetUint64(dataview));
//             dataList.m_small_lottery = Global.unify(Global.GetUint64(dataview));
//             dataList.lCurScore = Global.unify(Global.GetUint64(dataview));
// 
//             dataList.cbFreeTime = Global.GetInt8(dataview);
//             dataList.cbFreeAdd = Global.GetInt8(dataview);
//             
//             return dataList;
//         },
// 
//         analyze_Jackpot(dataview) {
//             var dataList = {};
//             dataview.pos = 0;
// 
//             dataList.lJackPot = [];
//             for(let i = 0;i < 5; ++i)
//                 dataList.lJackPot[i] = Global.unify(Global.GetUint64(dataview));
// 
//             return dataList;
//         },
// 
//         analyze_ControlInfo(dataview) {
//             let data = {};
//             dataview.pos = 0;
// 
//             data.RoomSha = Global.GetInt16(dataview);                           // WORD 房间杀率
//             data.RoomWin = Global.GetInt16(dataview);                           // WORD 系统赢
//             data.RoomLost = Global.GetInt16(dataview);                          // WORD 系统输
//             data.RoomSuiRate = Global.GetInt16(dataview);                       // WORD 当前随到
//             data.RoomResult = Global.GetInt8(dataview);                         // BYTE 控制结果 0无控制  1系统赢  2系统输
//             data.QunState = Global.GetInt8(dataview);                           // BYTE 是否需要判断控制 0不需要1需要
//             data.QunStock = Global.unify(Global.Read2ll(dataview));             // SCORE 群控库存
// 
//             data.IsDanKong = Global.GetInt8(dataview);                          // BYTE 单控是否生效 1是
//             data.DanRate = Global.GetInt16(dataview);                           // WORD 单控概率
//             data.DanStocks = Global.unify(Global.GetInt32(dataview));           // int 单控库存
//             data.DanSuiRate = Global.GetInt16(dataview);                        // WORD 单控随机值
//             data.DanType = Global.GetInt8(dataview);                            // BYTE 控制结果0无控制 1控制系统赢 2控制系统输
//             data.DanMinBet = Global.unify(Global.GetInt32(dataview));           // int 单控门槛
//             data.cbControlValue = Global.GetInt8(dataview);
// 
//             return data;
//         },
// 
//         analyze_Record(dataview) {
//             var dataList = {};
//             dataview.pos = 0;
// 
//             dataList.nBet = Global.GetInt32(dataview);
//             dataList.nWinLost = Global.GetInt32(dataview);
//             dataList.nTime = Global.GetInt32(dataview);
// 
//             return dataList;
//         },
// 
//         analyze_JackpotRecord(dataview) {
//             var dataList = {};
//             dataview.pos = 0;
//             dataList.cbType = Global.GetInt8(dataview);
//             dataList.cbFaceID = Global.GetInt8(dataview);
//             dataList.lLotteryMoney = Global.GetInt32(dataview);
//             dataList.nTime = Global.GetInt32(dataview);
//             dataList.szNickName = Global.Read2Char(dataview, BaseDefine.LEN_NICKNAME)
// 
//             return dataList;
//         },
//     },  
// 
//     start () {
// 
//     },
// 
// //用户摇奖
// // struct CMD_S_UserLottery 
// // {
// // 	BYTE	m_chair_id;
// // 	int		m_chip_size;
// // 	BYTE	m_desk_data[ROW_COUNT][5];
// // 	BYTE	m_is_berserk;					//是否狂热，是后面数据为狂热换牌数据
// // 	int		m_berserk_times;				//小游戏中的总倍数
// // 	BYTE	m_berserk_data[ROW_COUNT];
// // 	BYTE	m_line_count;					//中奖线数
// // 	BYTE	m_line_id[LINE_COUNT];					//中奖线id
// // 	BYTE	m_line_size[LINE_COUNT];				//中奖线长度
// // 	BYTE	m_line_icon[LINE_COUNT];				//中奖icon id
// // 	BYTE	m_line_times[LINE_COUNT];				//中奖线倍数
// // 	BYTE	m_kongming;						//是否免费，是加10次免费
// // 	BYTE	m_ruyi;							//是否如意，是则中大奖
// // 	SCORE	m_lottery_size;					//彩金
// // 	SCORE	m_deposit_lotttery;				//大彩金
// // 	SCORE	m_small_lottery;				//小游戏彩金
// // 	SCORE	lCurScore;						//当前分数
// 
// // 	BYTE	cbFreeTime;
// // 	BYTE	cbFreeAdd;		//免费增加次数
// // };
// 
// });
