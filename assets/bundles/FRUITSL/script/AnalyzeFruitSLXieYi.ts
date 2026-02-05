// import { _decorator, Component } from 'cc';
// import { GameProtocol } from './FruitSLGameProtocol';
// import { Global } from '..\..\..\Lobby\scripts\Base\Helper\Global';
// import { BaseDefine } from '..\..\..\Lobby\scripts\Base\Define\BaseDefine';
// const { ccclass } = _decorator;

// @ccclass('AnalyzeFruitSLXieYi')
// export class AnalyzeFruitSLXieYi extends Component {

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
//     public static for = let j = 0; j < 2; ++j) {;
//     public static dataList.nJetton[i] = Global.GetInt32 = dataview);//筹码配置;
//     public static dataList.lJackPot = Global.GetUint64 = dataview);;
//     public static return dataList; = return dataList;;
//     public static analyze_GameResult = dataview) {;
//     public static dataList.m_chair_id = Global.GetInt8 = dataview);;
//     public static dataList.m_chip_size = Global.GetInt32 = dataview);;
//     public static dataList.m_desk_data = []; = dataList.m_desk_data = [];;
//     public static dataList.m_desk_data[j] = Global.GetInt8 = dataview);;
//     public static dataList.m_line_icon = []; = dataList.m_line_icon = [];;
//     public static dataList.m_line_icon[j] = Global.GetInt8 = dataview);;
//     public static dataList.m_line_size = []; = dataList.m_line_size = [];;
//     public static dataList.m_line_size[j] = Global.GetInt8 = dataview);;
//     public static dataList.m_line_times = Global.GetInt16 = dataview);;
//     public static dataList.m_lottery_size = Global.unify = Global.GetUint64;
//     public static dataList.lCurScore = Global.unify = Global.GetUint64;
//     public static dataList.m_wildTimes = Global.GetInt32 = dataview);;
//     public static analyze_Jackpot = dataview) {;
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


// /**
//  * 注意：已把原脚本注释，由于脚本变动过大，转换的时候可能有遗落，需要自行手动转换
//  */
// // var GameProtocol = require("FruitSLGameProtocol")
// // var Global = require("Global")
// // var BaseDefine = require("BaseDefine")
// // cc.Class({
// //     extends: cc.Component,
// // 
// //     properties: {
// // 
// //     },
// // 
// //     statics: {
// //         analyzeData(m, s, dataview) {
// //             switch (s) {
// //                 case GameProtocol.SUB_S_REBACK_LOTTERY: {//游戏开始
// //                         return this.analyze_GameResult(dataview);   
// //                     }
// //                     break;
// //                 case GameProtocol.SUB_S_JACKPOT_RESET: { //下注
// //                         return this.analyze_Jackpot(dataview); 
// //                     }
// //                     break;  
// //                 case GameProtocol.SUB_S_SEND_CONTROL_INFO: {
// //                         return this.analyze_ControlInfo(dataview); 
// //                     }
// //                     break;
// //                 default:
// //                     break;
// //             }
// //             return null;
// //         },
// // 
// //         analyze_GameConfig(dataview) {//游戏状态
// //             var dataList = {};
// //             dataview.pos = 0;
// // 
// //             dataList.nJetton = [];
// //             for(let i = 0;i< GameProtocol.MAX_BET_LEVEL;i++){
// //                 dataList.nJetton[i] = Global.GetInt32(dataview);//筹码配置
// //             }
// // 
// //             dataList.lJackPot = Global.GetUint64(dataview);
// // 
// //             return dataList;
// //         },
// // 
// //         analyze_GameResult(dataview) {
// //             // Global.print(dataview);
// //             var dataList = {};
// //             dataview.pos = 0;
// // 
// //             dataList.m_chair_id = Global.GetInt8(dataview);
// //             dataList.m_chip_size = Global.GetInt32(dataview);
// // 
// //             dataList.m_desk_data = [];
// // 
// //             for(let j = 0; j < GameProtocol.MAX_COL_NUM; ++j) {
// //                 dataList.m_desk_data[j] = Global.GetInt8(dataview);
// //             }
// // 
// //             dataList.m_line_icon = [];
// //             for(let j = 0; j < 2; ++j) {
// //                 dataList.m_line_icon[j] = Global.GetInt8(dataview);
// //             }
// // 
// //             dataList.m_line_size = [];
// //             for(let j = 0; j < 2; ++j) {
// //                 dataList.m_line_size[j] = Global.GetInt8(dataview);
// //             }
// // 
// //             dataList.m_line_times = Global.GetInt16(dataview);
// // 
// //             dataList.m_lottery_size = Global.unify(Global.GetUint64(dataview));
// //             dataList.lCurScore = Global.unify(Global.GetUint64(dataview));
// // 
// //             dataList.m_wildTimes = Global.GetInt32(dataview);
// //             
// //             return dataList;
// //         },
// // 
// //         analyze_Jackpot(dataview) {
// //             var dataList = {};
// //             dataview.pos = 0;
// // 
// //             dataList.lJackPot = Global.GetUint64(dataview);
// // 
// //             return dataList;
// //         },
// // 
// //         analyze_ControlInfo(dataview) {
// //             let data = {};
// //             dataview.pos = 0;
// // 
// //             data.RoomSha = Global.GetInt16(dataview);                           // WORD 房间杀率
// //             data.RoomWin = Global.GetInt16(dataview);                           // WORD 系统赢
// //             data.RoomLost = Global.GetInt16(dataview);                          // WORD 系统输
// //             data.RoomSuiRate = Global.GetInt16(dataview);                       // WORD 当前随到
// //             data.RoomResult = Global.GetInt8(dataview);                         // BYTE 控制结果 0无控制  1系统赢  2系统输
// //             data.QunState = Global.GetInt8(dataview);                           // BYTE 是否需要判断控制 0不需要1需要
// //             data.QunStock = Global.unify(Global.Read2ll(dataview));             // SCORE 群控库存
// // 
// //             data.IsDanKong = Global.GetInt8(dataview);                          // BYTE 单控是否生效 1是
// //             data.DanRate = Global.GetInt16(dataview);                           // WORD 单控概率
// //             data.DanStocks = Global.unify(Global.GetInt32(dataview));           // int 单控库存
// //             data.DanSuiRate = Global.GetInt16(dataview);                        // WORD 单控随机值
// //             data.DanType = Global.GetInt8(dataview);                            // BYTE 控制结果0无控制 1控制系统赢 2控制系统输
// //             data.DanMinBet = Global.unify(Global.GetInt32(dataview));           // int 单控门槛
// //             data.cbControlValue = Global.GetInt8(dataview); 
// // 
// //             return data;
// //         },
// // 
// //         analyze_Record(dataview) {
// //             var dataList = {};
// //             dataview.pos = 0;
// // 
// //             dataList.nBet = Global.GetInt32(dataview);
// //             dataList.nWinLost = Global.GetInt32(dataview);
// //             dataList.nTime = Global.GetInt32(dataview);
// // 
// //             return dataList;
// //         },
// // 
// //         analyze_JackpotRecord(dataview) {
// //             var dataList = {};
// //             dataview.pos = 0;
// //             dataList.cbType = Global.GetInt8(dataview);
// //             dataList.cbFaceID = Global.GetInt8(dataview);
// //             dataList.lLotteryMoney = Global.GetInt32(dataview);
// //             dataList.nTime = Global.GetInt32(dataview);
// //             dataList.szNickName = Global.Read2Char(dataview, BaseDefine.LEN_NICKNAME)
// // 
// //             return dataList;
// //         },
// //     },  
// // 
// //     start () {
// // 
// //     },
// // 
// // });
