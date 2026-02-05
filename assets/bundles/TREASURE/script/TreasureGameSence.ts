import { _decorator, Node, sp, AudioClip, Label, log, v3, tween, Tween, Sprite, instantiate, Toggle, Prefab } from 'cc';
//import { GameBase } from "..\..\..\Lobby\scripts\Base\Game\GameBase";
// import { LBGameBase } from '../../Hall/script/Game/LB/LBGameBase';
// import { ProtocolGameServer } from '..\..\..\Lobby\scripts\Base\ProtocolGameServer';
// import { AnalyzeXieYi } from './AnalyzeTreasureXieYi';
// import { MakeXieYi } from './MakeTreasureXieYi';
// import { Global } from '..\..\..\Lobby\scripts\Base\Helper\Global';
// import { topTipMsg } from '..\..\..\Lobby\scripts\homesence\topTipMsg';
// import { UIHelper } from 'UIHelper';
// import { BaseDefine } from '..\..\..\Lobby\scripts\Base\Define\BaseDefine';
// import { GameConstant } from '..\..\..\Lobby\scripts\Base\Game\GameConstant';
// const { ccclass, menu, property } = _decorator;

// import { CServerItem } from 'CServerItem'
// import GameManagerBase from 'GameManagerBase'
// import ScenceManager from 'HNScenceManager'

import { CMD_GC_GameConfig, CMD_S_User_Rechange_Success,CMD_GC_GameResult, CMD_GC_GameJackPot,TREASURE_BD_NAME, TREASURE_EVENT_CONFIG, TreasureGameProtocol } from './TreasureGameProtocol';
import { AudioPlay } from '../../../Script/External/AudioPlay';
import { TreasureSocketManager } from './manager/TreasureSocketManager';
import { GlobalUserItem } from '../../../Script/Model/GlobalUserItem';
import { GameMenu } from '../../Hall/prefabs/game/GameMenu';
import GameTool from '../../../Script/Game/GameTool';
import { TreasureRollPanel } from './TreasureRollPanel';
import { HeadSprite } from '../../../Script/External/HeadSprite';
import { TreasureEventManager } from './manager/TreasureEventManager';
import { MyEvent } from '../../../Script/Model/EventTargetManager';
import { PublicDefine } from '../../../Script/Model/PublicDefine';
import { ExternalFun } from '../../../Script/External/ExternalFun';
import { tagMobileUserInfoHead } from '../../../Script/Head/CMD_GameServer';
import { LBGameBase } from '../../Hall/script/Game/LB/LBGameBase';
import { GameFrameEngine } from '../../../Script/Model/GameFrameEngine';
import SceneManager from '../../../Script/Model/SceneManager';
import { GlobalLanText } from 'db://assets/Script/Lan/GlobalLanText';

//import { TreasureSmallPanel } from './TreasureSmallPanel';

//import { GoldTigerRule } from './GoldTigerRule';

const { ccclass, menu, property } = _decorator;
const ShowNextJackpotTime = 10;
@ccclass('TreasureGameSence')
@menu('Game/Treasure/GameSence') 
export class TreasureGameSence extends LBGameBase {
    @property(Node)
    public smallNode :Node = null;
    @property(Node)
    public freeLeftNode :Node = null;
    @property(Node)
    public freeTipNode :Node = null;
    @property(Node)
    public ruleNode:Node = null;
    @property([sp.SkeletonData])
    public winSpineData :Array<sp.SkeletonData> = [];
    @property([AudioClip])
    public audioArr :Array<AudioClip>= [];
    @property([sp.Skeleton])
    public jackpotNode : Array<sp.Skeleton> = [];
    @property([sp.Skeleton])
    public jackpotTopNode : Array<sp.Skeleton>= [];
    @property(Node)
    public rightJackpotNode :Node = null;
    @property(Node)
    public rightJackpotPlayer1:Node = null;
    @property(Node)
    public rightJackpotPlayer2 :Node= null;
    @property(Node)
    public rightJackpotPanel :Node= null;
    @property(Node)
    public rightJackPotClone :Node= null;
    @property(Node)
    public rightJackPotShowNode :Node= null;
    @property(Node)
    public rightJackPotContent :Node= null;

    @property(Prefab)
    public m_gameMenu: Prefab = null;

    public delayNextTime = 0
    update (dt: any) {
        if(this.delayNextTime <= 0) { 
            this.jumpNextJackpot(); 
        }else{ 
            this.delayNextTime -= dt; 
        } 
    }
    public rollPanel: TreasureRollPanel = null;
    getItemSpineData (id: any) {
        if(this.rollPanel) { 
            return this.rollPanel.getItemSpineData(id); 
        } 
    }
    public smallPanel = null
    public freeTipLabel :Label = null
    public judgeFuncArr = []
    public jackpotRecord = []
    onLoad () {
        //this._super(); 
        super.onLoad();
        this.smallPanel = this.smallNode.getComponent("TreasureSmallPanel"); 
        this.freeTipLabel = this.freeTipNode.getComponent(Label); 
        this.LG_PATH_SC = "LB-Fruit9X/";  
        this.judgeFuncArr = []; 
        this.jackpotRecord = []; 
    }

    public allWinScore = 0
    public nowShowIdx = 0
    start () {
       // this._super(); 
        super.start();
        // let player = this.getSelfPlayer(); 
        // if(player) 
        //     this._lastScore = player.getUserScore(); 
        // this.upPlayerScore(this._lastScore); 
        this.allWinScore = 0; 
       // cc.vv.audioMgr.playBGM("bgm"); 
        AudioPlay.getInstance().playMusic("audio/bgm", TREASURE_BD_NAME)

        this.nowShowIdx = 0; 
        this.delayNextTime = ShowNextJackpotTime; 
        this.jackpotRecord = []; 
        //  this.getJackpotRecord(); 
        TreasureSocketManager.instance.sendJackpotRecord();

        TreasureEventManager.instance.registerMsg(TREASURE_EVENT_CONFIG.EVENT_GAME_SCENE_CONFIG, this.gameSceneConfigCB, this)

        TreasureEventManager.instance.registerMsg(TREASURE_EVENT_CONFIG.EVENT_GAME_RESULT, this.gameResultCB, this)

        TreasureEventManager.instance.registerMsg(TREASURE_EVENT_CONFIG.EVENT_GAME_JackPot, this.gameJackPotCB, this)

        TreasureEventManager.instance.registerMsg(TREASURE_EVENT_CONFIG.RECHARGE_SUCCESS, this.RechangeSuccessCB, this)
    }

    
    RechangeSuccessCB(event:MyEvent){
        let ret:CMD_S_User_Rechange_Success = event.detail as CMD_S_User_Rechange_Success;
        this._currentScore = ret.lScore
        this.upPlayerScore(this._currentScore);
    }

    gameSceneConfigCB(event:MyEvent){
        let ret:CMD_GC_GameConfig = event.detail as CMD_GC_GameConfig;
        this.gameConfig = ret; 
        log("[gameSceneConfigCB] this.gameConfig",this.gameConfig); 
        this.bets = this.gameConfig.nJetton; 
        this.curBetIndex = 0; 
        this.refrushBet(); 
        this.updateJackpot(this.gameConfig); 
        this.rollPanel.setJackpotValue(this.gameConfig.lJackPot); 
        this.rollPanel.forceStop();

       
    }

    gameResultCB(event:MyEvent){

        let ret:CMD_GC_GameResult = event.detail as CMD_GC_GameResult;
        this.onRollEndInfo(ret)
    }

    gameJackPotCB(event:MyEvent){
        let ret:CMD_GC_GameJackPot = event.detail as CMD_GC_GameJackPot;
        this.updateJackpot(ret)
    }
    public jackpotScore = 0
    updateJackpot(data: any) {
      //  log("updateJackpot data.lJackPot = "+JSON.stringify(data))
        this.rollPanel.updateJackpotValue(data.lJackPot);
    }
    
    getNeedShowValue(val: any) {
        let str = '' + val;
        if (val < 100) {
            if (val < 10) {
                str = '00' + val;
            } else {
                str = '0' + val;
            }
        }
        return str;
    }
    test () {
        // ScenceManager.Instance().setGameComponent(this); 
        
        // this.gameConfig.nJetton = [50,100,500,5000] 
        // this.bets = [50,100,500,5000] 
        // this._currentScore = cc.vv.globalUserInfo.getUserScore(); 
        // this._lastScore = cc.vv.globalUserInfo.getUserScore(); 
        // this.curBetIndex = 0; 
        // this.leftFreeCount = 0; 
        // cc.vv.needFree = false; 
    }

    addNormalButtonListener () {
       // UIHelper.addButtonListener(this.startBtn, this.node, "LBGameBase", "onClickStart"); 
      //  UIHelper.addButtonListener(this.quickBtn, this.node, "LBGameBase", "onClickQuick"); 
        // UIHelper.addButtonListener(this.maxBtn, this.node, "LBGameBase", "onClickMenu"); 
        // UIHelper.addButtonListener(this.addBtn, this.node, "LBGameBase", "onClickAdd"); 
        // UIHelper.addButtonListener(this.delBtn, this.node, "LBGameBase", "onClickDel"); 

        
        this.startBtn.on(Node.EventType.TOUCH_END, this.onClickStart, this)
        this.quickBtn.on(Node.EventType.TOUCH_END, this.onClickQuick, this)
        this.maxBtn.on(Node.EventType.TOUCH_END, this.onClickMenu, this)
        this.addBtn.on(Node.EventType.TOUCH_END, this.onClickAdd, this)
        this.delBtn.on(Node.EventType.TOUCH_END, this.onClickDel, this)
    }
    
    addSetBtnListener () {
    }

    initStartTouchEvent () {
    }

    testResult () {
        // let data = {}; 
        // data.cbFreeAdd = 0; 
        // data.cbFreeTime = this.leftFreeCount >= 0?this.leftFreeCount:0; 
        // data.m_berserk_data1 = []; 
        // data.m_berserk_data2 = []; 
        // data.m_chair_id = 0; 
        // data.m_chip_size = this.bets[this.curBetIndex]; 
        // data.m_deposit_lotttery = 0; 
        // data.m_is_berserk = 0; 
        // data.m_kongming = 0; 
        // data.m_ruyi = 0; 
        // data.m_lottery_size = 0; 
        // data.lCurScore = this._currentScore; 
        // data.m_line_count = 0; 
        // data.m_line_icon = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]; 
        // data.m_line_id = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]; 
        // data.m_line_size = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]; 
        // data.m_line_times = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]; 
        // data.m_desk_data = [[0,0,0,0,0],[0,0,0,0,0],[0,0,0,0,0]]; 
        // let freeCount = 0; 
        // for(let i = 0; i < 3; ++i) { 
            // for(let j = 0; j < 5; ++j) { 
                // data.m_desk_data[i][j] = this.getRandomValue(j); 
                // if(i == 2 && j > 1 && cc.vv.needFree) { 
                    // data.m_desk_data[i][j] = GameProtocol.FREE_ICON 
                // } 
                // if(data.m_desk_data[i][j] == GameProtocol.FREE_ICON) { 
                    // freeCount++; 
                // } 
            // } 
        // } 
        // if(freeCount >= 3) { 
            // data.cbFreeTime = 5; 
            // data.cbFreeAdd = 5; 
            // data.m_kongming = 1; 
        // } 
        // let iconTimes = [ 
            // [0,0,5,10,25], 
            // [0,0,5,10,25], 
            // [0,0,5,10,25], 
            // [0,0,5,15,30], 
            // [0,0,5,15,30], 
            // [0,0,10,20,40], 
            // [0,0,10,20,40], 
            // [0,0,10,20,50], 
            // [0,0,10,25,70], 
            // [0,0,10,25,80], 
            // [0,0,10,25,80], 
            // [0,0,10,25,80], 
            // [0,0,10,25,80], 
        // ]; 
        // let linesArr = this.rollPanel.linesArr; 
        // let win = 0; 
        // for(let i = 0; i < GameProtocol.MAX_LINE_COUNT; ++i) { 
            // let lineArr = linesArr[i]; 
            // let count = 1; 
            // let startV = -1; 
            // for(let j = 0; j < lineArr.length; ++j) { 
                // let idx = lineArr[j]; 
                // let x = idx % 10; 
                // let y = Math.floor(idx/10); 
                // let value = data.m_desk_data[y][x]; 
                // if(j == 0) { 
                    // startV = value; 
                // }else{ 
                    // if(value == GameProtocol.WILD_ICON || value == startV) { 
                        // count++; 
                    // }else{ 
                        // break; 
                    // } 
                // } 
            // } 
            // if(count >= 3) { 
                // data.m_line_id[data.m_line_count] = i; 
                // data.m_line_size[data.m_line_count] = count; 
                // data.m_line_icon[data.m_line_count] = startV; 
                // data.m_line_times[data.m_line_count] = iconTimes[startV][count-1]; 
                // win += data.m_line_times[data.m_line_count]; 
                // data.m_line_count++; 
            // } 
        // } 
        // data.m_lottery_size = Global.unify(win*data.m_chip_size/50)*5; 
        // data.lCurScore = this._currentScore + data.m_lottery_size; 
        // this._lastScore = data.lCurScore; 
        // cc.vv.globalUserInfo.setUserScore(this._lastScore*100); 
        // data = { 
            // "m_chair_id": 0, 
            // "m_chip_size": 30000, 
            // "m_desk_data": [ 
                // [ 
                    // 2, 
                    // 0, 
                    // 13, 
                    // 12, 
                    // 1 
                // ], 
                // [ 
                    // 13, 
                    // 9, 
                    // 16, 
                    // 14, 
                    // 14 
                // ], 
                // [ 
                    // 0, 
                    // 4, 
                    // 0, 
                    // 1, 
                    // 8 
                // ] 
            // ], 
            // "m_is_berserk": 1, 
            // "m_berserk_times": 6, 
            // "m_berserk_data": [ 
                // 0, 
                // 1, 
                // 2 
            // ], 
            // "m_line_count": 1, 
            // "m_line_id": [ 
                // 24, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0 
            // ], 
            // "m_line_size": [ 
                // 4, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0 
            // ], 
            // "m_line_icon": [ 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0 
            // ], 
            // "m_line_times": [ 
                // 10, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0, 
                // 0 
            // ], 
            // "m_kongming": 0, 
            // "m_ruyi": 0, 
            // "m_lottery_size": 10000, 
            // "m_deposit_lotttery": 0, 
            // "lCurScore": 91900137, 
            // "cbFreeTime": 0, 
            // "cbFreeAdd": 0 
        // } 
        // setTimeout(()=>{ 
            // this.onRollEndInfo(data); 
        // }, 300); 
    }

    getRandomValue (i: any) {
        if(i > 0) { 
            return this.rollPanel.getRandomValue(); 
        } 
        let ddd = Math.floor(Math.random()*100); 
        if(ddd > 90) { 
            return ddd%2+10; 
        } 
        return ddd % 9; 
    }

    onEventSceneMessage (gameStatus: any, lookonUser: any, data: any) {
        // Global.print("GameSence onEventSceneMessage 场景消息  "); 
        // var arr = new DataView(data.slice(0, 8)); 
        // var dataView = new DataView(data.slice(8)); 
        // var msgHead = { m: arr.getUint16(4, true), s: arr.getUint16(6, true), d: null }; 
        // arr = null; 
        // this.gameConfig = AnalyzeXieYi.analyze_GameConfig(dataView); 
        // Global.print(this.gameConfig); 
        // this.bets = this.gameConfig.nJetton; 
        // this.curBetIndex = 0; 
        // this.refrushBet(); 
        // this.rollPanel.setJackpotValue(this.gameConfig.lJackPot); 
        // this.rollPanel.forceStop(); 
    }

    onEventGameMessage (data: any) {
        // var arr = new DataView(data.slice(0, 8)); 
        // var dataView = new DataView(data.slice(8)); 
        // var msgHead = { m: arr.getUint16(4, true), s: arr.getUint16(6, true), d: null }; 
        // arr = null; 
        // var msg = AnalyzeXieYi.analyzeData(msgHead.m, msgHead.s, dataView); 
        // switch (msgHead.s) { 
            // case GameProtocol.SUB_S_REBACK_LOTTERY: {     // 操作记录 
                // Global.print("SGLB::结果"); 
                // this.onRollEndInfo(msg); 
            // } 
            // break; 
            // case GameProtocol.SUB_S_JACKPOT_RESET: {     // 操作记录 
                // Global.print("JACKPOT:"+JSON.stringify(msg));  
                // this.rollPanel.updateJackpotValue(msg.lJackPot); 
            // } 
            // break; 
            // case GameProtocol.SUB_S_SEND_CONTROL_INFO: { 
                // Global.print("SUB_S_SEND_CONTROL_INFO");  
                // this.onSubSendControlInfo(msg); 
            // } 
            // break; 
            // default: { 
                // Global.print("SGLBGameSence onEventGameMessage error "); 
            // } 
            // break; 
        // } 
    }

    showDebugRewardInfo () {
        // let count = this.gameEndData.m_line_count; 
        // let lineid = this.gameEndData.m_line_id; 
        // let str = "中奖信息：" + count + "条线["; 
        // for(let i = 0; i < count; ++i) { 
            // str += (lineid[i]+1) + ','; 
        // } 
        // str += ']'; 
        // str += this.gameEndData.m_kongming == 1 ? "\n中免费次数" : ""; 
        // str += this.gameEndData.m_ruyi == 1 ? "、中彩金" : ""; 
        // str += this.gameEndData.m_is_berserk == 1 ? "、中小游戏" : ""; 
        // const infoNode = cc.find("ControlInfo/info", this.node); 
        // infoNode.getChildByName("reward").getComponent(cc.RichText).string = str; 
    }

    onEventGameRecord (data: any) {
        // let dd = AnalyzeXieYi.analyze_Record(data); 
        // this._gameRecords.push(dd); 
        // this.addOneRecord(dd); 
    }

    onEventJackpotRecord (data: any) {
       /// let dd = AnalyzeXieYi.analyze_JackpotRecord(data); 
        this.jackpotRecord.push(data); 
       // Global.print(data); 
       log("[onEventJackpotRecord] data", data);
        if(this.jackpotRecord.length == 1) { 
            this.showWithNowIdx(); 
        } 
    }
    public delayMarqueueTime = 0
    public updateMaring = false
    public marqueueArr = []
    onSocketHorseMessage (data: any) {
        //    // if(cc.vv.config.ReviewApk) {return;} 
        //     if(this.node.getChildByName("notice1") == null) {return;} 
        //     //Global.print(data) 
        //     log(data)
        //     var str = data.szMessage; 
        //     var list = str.split('##'); 
        //     if(this.getGameKind() == list[0]) { 
        //         var rewardTxt = ['', 'jackpot']; 
        //         var gameinfo = GameConstant.getGameUiInfoByKindId(list[0]); 
        //         var sstr = `Jogador <color=#65c7ff>${list[2]}</color> no jogo <color=#00ff00>${gameinfo.en_name}</color>, ganhou o prêmio ${rewardTxt[list[1]]}, ganha <color=#fff21a>R$${(list[3]/100).toFixed(2)}</color>`; 
        //         this.marqueueArr.push(sstr); 
        //         if(!this.updateMaring) { 
        //             this.updateMaring = true; 
        //             this.schedule(this.updateMarqueue); 
        //         } 
        //         if(this.delayMarqueueTime <= 0) { 
        //             this.delayMarqueueTime += 5; 
        //         } 
        //     } 
        //     this.rightJackpotPanel.active = false; 
        //     this.jackpotRecord.splice(0); 
        //     this.nowShowIdx = 0; 
        //     this.getJackpotRecord(); 
        this.rightJackpotPanel.active = false;
        this.jackpotRecord.splice(0);
        this.nowShowIdx = 0;
        TreasureSocketManager.instance.sendJackpotRecord()
    }

    showWithNowIdx () {
        if(this.jackpotRecord.length <= 0) { 
            return; 
        } 
        if(this.nowShowIdx >= this.jackpotRecord.length) { 
            this.nowShowIdx = 0; 
        } 
        this.rightJackpotNode.active = true; 
        let info = this.jackpotRecord[this.nowShowIdx]; 
        this.setItemInfos(this.rightJackpotPlayer1, info); 
        // this.rightJackpotPlayer1.y = 0; 
        // this.rightJackpotPlayer2.y = -60; 
        this.rightJackpotPlayer1.position = v3(this.rightJackpotPlayer1.position.x, 0)
        this.rightJackpotPlayer2.position = v3(this.rightJackpotPlayer2.position.x, -60)
        this.delayNextTime = ShowNextJackpotTime; 
    }

    jumpNextJackpot () {
        if(this.jackpotRecord.length < 2) { 
            return; 
        } 
        this.nowShowIdx++; 
        if(this.nowShowIdx >= this.jackpotRecord.length) { 
            this.nowShowIdx = 0; 
        } 
        let info = this.jackpotRecord[this.nowShowIdx]; 
        let node1 = null; 
        let node2 = null; 
        if(this.rightJackpotPlayer1.position.y > this.rightJackpotPlayer2.position.y) { 
            node1 = this.rightJackpotPlayer1; 
            node2 = this.rightJackpotPlayer2; 
        }else{ 
            node1 = this.rightJackpotPlayer2; 
            node2 = this.rightJackpotPlayer1; 
        } 
        this.setItemInfos(node2, info); 
        // node1.stopAllActions(); 
        // node2.stopAllActions(); 
        Tween.stopAllByTarget(node1)
        Tween.stopAllByTarget(node2)
        tween(node1) 
            //.to(1, {y: 60}) 
            .to(1, { position: v3(node1.position.x, 60) })
            .call(()=>{ 
                //node1.y = -60;
                node1.position = v3(node1.position.x, -60) 
            }) 
            .start() 
        tween(node2) 
            //.to(1, {y: 0}) 
            .to(1, { position: v3(node2.position.x, 0) })
            .start() 
        this.delayNextTime = ShowNextJackpotTime; 
    }

    setItemInfos (node: any, info: any) {
        if(!node || !info) { 
            return; 
        } 
        node.active = true; 
        let uItem = {
            dwUserID: 0, dwCustomID: 0, wFaceID: info.cbFaceID
        }
        HeadSprite.showHeadImg(node.getChildByName("head").getChildByName("spr"), uItem)
       // node.getChildByName("head").getChildByName("spr").getComponent(Sprite).spriteFrame = cc.vv.globalUserInfo.getHeadSpriteFrameByFaceID(info.cbFaceID); 
        node.getChildByName("name").getComponent(Label).string = info.szNickName; 
       // node.getChildByName("score").getComponent(Label).string = 'R$'+GameTool.formatString2Score(info.lLotteryMoney); 
       node.getChildByName("score").getComponent(Label).string = GlobalUserItem.getCurrentTagStr()+  (info.lLotteryMoney/ 100).toFixed(2)
    }

    onClickShowJackpotUser () {
        this.rightJackpotPanel.active = true; 
        this.rightJackpotPanel.getChildByName("mark").active = true; 
        for(let i = 0; i < 10; ++i) { 
            let item = null; 
           // if(i >= this.rightJackPotContent.childrenCount) { 
            if(i >= this.rightJackPotContent.children.length) { 
                item = instantiate(this.rightJackPotClone); 
                item.parent = this.rightJackPotContent; 
            }else{ 
                item = this.rightJackPotContent.children[i]; 
            } 
            if(item) { 
                let info = this.jackpotRecord[i]; 
                if(info) { 
                    this.setItemInfos(item, info); 
                }else{ 
                    item.active = false; 
                } 
            } 
        } 
        //this.rightJackPotShowNode.stopAllActions(); 
        Tween.stopAllByTarget(this.rightJackPotShowNode)
        //this.rightJackPotShowNode.scaleY = 0; 
        this.rightJackPotShowNode.scale = v3(this.rightJackPotShowNode.scale.x, 0) 
        tween(this.rightJackPotShowNode) 
           // .to(0.07, {scaleY:1}) 
           .to(0.07, {scale:v3(this.rightJackPotShowNode.scale.x,1)}) 
            .start() 
    }

    onClickHideJackpotUser () {
        this.rightJackpotPanel.getChildByName("mark").active = false; 
        // this.rightJackPotShowNode.stopAllActions(); 
        Tween.stopAllByTarget(this.rightJackPotShowNode)
        // this.rightJackPotShowNode.scaleY = 1; 
        this.rightJackPotShowNode.scale = v3(1, 1, 1)
        tween(this.rightJackPotShowNode) 
            //.to(0.07, {scaleY:0}) 
            .to(0.07, { scale: v3(1, 0, 1) })
            .call(()=>{ 
                this.rightJackpotPanel.active = false; 
            }) 
            .start() 
    }

    backHome () {
        // if (CServerItem.get()) { 
             // CServerItem.get().PerformStandUpAction(1); 
        // } else { 
            // this.exitGame(); 
        // } 
        // this._backHome = true; 
        // ScenceManager.Instance().gameBackScence(); 
        // GameManagerBase.Instance().setInGameServerID(-1); 
    }

    exitGameWhenPlaying () {
        // if(!this._gameEnd || this._nFreeCount > 0) { 
            // topTipMsg.showTopTipMsg("O jogo está em andamento e não pode ser encerrado."); 
            // return; 
        // } 
        // if(cc.vv.config.ReviewApk) { 
            // cc.game.end(); 
            // return; 
        // } 
        // this.goldGameLeave(); 
    }

    ShowGuideNode () {
       // topTipMsg.showTopTipMsg("Não há fichas suficientes para continuar apostando"); 
        ExternalFun.getToastLayer().showToast(1.5, "Não há fichas suficientes para continuar apostando");
        this.quickBtn.getComponent(Toggle).isChecked = false; 
        this.upBtnInteractable(this.startBtn, true); 
        this.upBetAddOrDelState(); 
    }

    showBackTips () {
        this.backPanel.active = true; 
    }

    hideBackTips () {
        this.playEffect("button"); 
        this.backPanel.active = false; 
    }
    public _bFreeEnd = false
    public _winTimes = 0
    onRollEndInfo (data: any) {
        // data.m_is_berserk = 1 //测试代码 出smallGame
        // data.m_berserk_times = 3
        // data.m_berserk_data[0] = 2
        // data.m_berserk_data[1] = 3
        // data.m_berserk_data[2] = 1
        //data.m_ruyi = 1  //测试代码 出JACKPOT
       // data.m_deposit_lotttery = 3304.985700000011
        log(" 此物有毒 宝藏 "+JSON.stringify(data)); 
        log(this._nFreeCount); 
        this.judgeFuncArr = [ 
            this.judgeJackpot, 
            this.judgeSmall, 
            this.judgeFree, 
            this.judgeNormal 
        ]; 
        this.gameEndData = data; 
        if(this._nFreeCount > 0) { 
            this.upFreeCount(); 
        }else{ 
            log("this._nFreeCount<=0?????") 
            this._nFreeTotal = 0; 
        } 
        let endSp = data.cbFreeTime > 0; 
        this._bFreeEnd = false; 
        if(this._bSpecialGame || endSp) { 
            this._bSpecialGame = endSp; 
            this._nFreeWin += data.m_lottery_size; 
            this._bFreeEnd = data.cbFreeTime == 0; 
        } 
        this._nFreeCount = data.cbFreeTime; 
        this._nFreeTotal += data.cbFreeAdd; 
        this._bFreeState = data.m_kongming; 
        this._winTimes = Math.floor(data.m_lottery_size*this.MAX_LINE*100 / data.m_chip_size); 
        this.rollPanel.setRollDatas(data); 
        this.rollPanel.openPrizes(false, this._bQuickGame); 
        this.showDebugRewardInfo(); 
    }

    makeXieYi (m: any, s: any, data: any) {
        // if(m == ProtocolGameServer.MDM_GF_FRAME) { 
            // return //new DataView(arrayBuffer) 
        // } 
        // return MakeXieYi.makeRoll(data); 
    }

    onClickRecord () {
        this.recordContent.removeAllChildren(); 
        this._gameRecords.splice(0); 
        this.recordPanel.active = true; 
       // this.getGameRecord(); 
       TreasureSocketManager.instance.sendJackpotRecord()
    }

    onSendRoll () {
       // let t = {}; 
       let retN = this.gameConfig.nJetton[this.curBetIndex]; 
       // this.SendGameSocketData(GameProtocol.SUB_C_LOTTERY, t); 
       TreasureSocketManager.instance.sendGetRoll(retN);
    }

    upLeftCount () {
        this.freeLeftNode.active = this._bSpecialGame; 
        if(this._bSpecialGame) { 
            this.freeLeftNode.getChildByName("left").getComponent(Label).string = this._nFreeCount + '/' + this._nFreeTotal; 
        } 
    }

    upFreeCount () {
        let funcNode = this.node.getChildByName("FuncBtnNode"); 
        let left = funcNode.getChildByName("btn_left"); 
        left.active = this._nFreeCount > 0; 
        left.getChildByName("left").getComponent(Label).string = (this._nFreeCount-1) + '/' + this._nFreeTotal; 
    }

    public playingEffectID = -1
    onStartRoll () {
        log("[onStartRoll] go")
        if(!this._gameEnd) return; 
       // this.node.stopAllActions(); 
       Tween.stopAllByTarget(this.node)
        this.resetGameView(); 
        if(this.playingEffectID != -1) { 
          //  cc.vv.audioMgr.stopSFX(this.playingEffectID); 
          AudioPlay.getInstance().stopEffect()
        } 
        if(!this.judgeCannotRollGame()) { 
            return; 
        } 
        this._gameEnd = false; 
        this.changeGameState(1); 
        // if(!cc.vv.audioMgr.resumeBackMusic()) { 
        //     cc.vv.audioMgr.playBGM("bgm"); 
        // } 
        this.upLeftCount(); 
        this.onSendRoll(); 
        this.showCenterNormal(); 
        this.onGameStart(); 
        this.rollPanel.startRollActions(); 
    }

    judgeCannotRollGame() {
        log("[judgeCannotRollGame] todo")
        // return true
        if(!this.bets || !this.gameConfig || !this.gameConfig.nJetton || this.curBetIndex == null) { 
            return false; 
        } 
        if(this._nFreeCount > 0) { 
            return true; 
        } 
        let curBet = parseFloat(GameTool.formatString2Score(this.bets[this.curBetIndex]));
        if(this._lastScore < curBet) { 

            this.showLowLackMoney(); 
           // this.onClickStopAuto({ target: this.stopAutoBtn })
           this.quickBtn.getComponent(Toggle).isChecked = false
           this._bAutoGame = false;
           this.upBtnInteractable(this.startBtn, true)
           this.upBetAddOrDelState()

            return false; 
        } 
        this._currentScore = (this._lastScore - curBet)
        this.upPlayerScore(this._currentScore);
        return true; 
    }
    showLowLackMoney() {
        log("[showLowLackMoney]")
        TreasureEventManager.instance.postMsg(TREASURE_EVENT_CONFIG.EVENT_GAME_SHOW_GET_MONEY)
    }
    refrushBet () {
        this.upBetAddOrDelState(); 
        let bet = this.bets[this.curBetIndex]; 
        this.betNode.getChildByName("allbet").getComponent(Label).string = GameTool.formatString2Score(bet); 
    }

    resetGameView () {
        this.resultNode.active = false; 
        this.node.getChildByName("freeWin").active = false; 
    }

    resetAllBtn () {
        if(this._bAutoGame || this._bSpecialGame) return; 
        this.upBtnInteractable(this.startBtn, true); 
        this.upBetAddOrDelState(); 
    }

    onGameStart () {
        this.upBtnInteractable(this.startBtn, false); 
        this.upBtnInteractable(this.addBtn, false); 
        this.upBtnInteractable(this.delBtn, false); 
    }
    public winAniIdx = 0
    judgeJackpot () {
        if(this.gameEndData.m_ruyi == 1) { 
            tween(this.node) 
                .delay(1) 
                .call(()=>{ 
                    this.winAniIdx = 4; 
                    log("此物有毒 进入了 JACKPOT  m_deposit_lotttery= "+this.gameEndData.m_deposit_lotttery)
                    log("此物有毒 进入了 JACKPOT  allWinScore = "+this.gameEndData.m_deposit_lotttery)
                 //   let deposit_lotttery = ((this.gameEndData.m_deposit_lotttery/100).toFixed(2))
                    this.needPlayinfScore = this.gameEndData.m_deposit_lotttery
                    this.allWinScore += this.gameEndData.m_deposit_lotttery
                    this.playEffectByID(this.winAniIdx); 
                    this.showResultPanel(); 
                }) 
            .start() 
            return true; 
        } 
        if(this.gameEndData.m_is_berserk != 1) { 
            let deposit_lotttery = this.gameEndData.m_deposit_lotttery//parseFloat((this.gameEndData.m_deposit_lotttery/100).toFixed(2))
            this.allWinScore += (deposit_lotttery)
            this.showCenterWinScore(this.allWinScore); 
        }  
        return false; 
    }

    judgeSmall () {
        if(this.gameEndData.m_is_berserk == 1) { 
            tween(this.node) 
                .delay(1) 
                .call(()=>{ 
                    this.smallPanel.showPanel(this.rollPanel.bonusIcons, this.gameEndData.m_berserk_data, this.gameEndData.m_small_lottery); 
                    this.allWinScore += this.gameEndData.m_berserk_times*this.gameEndData.m_lottery_size; 
                }) 
                .start() 
            return true; 
        } 
        return false; 
    }

    smallEnd () {
        if(this.gameEndData.m_small_lottery > 0) { 
            this.winAniIdx = 4; 
            this.needPlayinfScore = this.gameEndData.m_small_lottery; 
            this.allWinScore += this.gameEndData.m_small_lottery; 
            this.showCenterWinScore(this.allWinScore); 
            this.showResultPanel(); 
        }else{ 
            this.pickOneResult(); 
        } 
    }

    getSmallJsckIdx () {
        let data = this.gameEndData.m_berserk_data; 
        if(data[0] == 1 && data[1] == 2 && data[2] == 3) { 
            return 4 
        } 
        if(data[0] == 3 && data[1] == 3 && data[2] == 3) { 
            return 3 
        } 
        if(data[0] == 2 && data[1] == 2 && data[2] == 2) { 
            return 2 
        } 
        if(data[0] == 1 && data[1] == 1 && data[2] == 1) { 
            return 1 
        } 
        if(data[0] == 0 && data[1] == 0 && data[2] == 0) { 
            return 0 
        } 
        return -1; 
    }

    judgeFree () {
        if(this._bFreeState == 1) { 
            tween(this.node) 
                .delay(1) 
                .call(()=>{ 
                    this.showGetFreeTimes(this.gameEndData.cbFreeAdd); 
                    if(this.gameEndData.m_is_berserk != 1) 
                        this.allWinScore += this.gameEndData.m_lottery_size; 
                    this.showCenterWinScore(this.allWinScore); 
                }) 
                .start() 
            return true; 
        }else if(!this._bSpecialGame && this.gameEndData.m_chip_size == 0) { 
            tween(this.node) 
                .delay(1) 
                .call(()=>{ 
                    if(this.gameEndData.m_is_berserk != 1) 
                        this.allWinScore += this.gameEndData.m_lottery_size; 
                    this.showCenterWinScore(this.allWinScore); 
                    if(this.allWinScore > 0) { 
                        this.needPlayinfScore = this.allWinScore; 
                        this.showFreeWin(); 
                    }else{ 
                        this.delayStartNextRoll(0.1); 
                    } 
                }) 
            .start() 
            return true; 
        } 
        return false; 
    }

    judgeNormal () {
        if(this._bSpecialGame){ 
            this.delayStartNextRoll(1); 
            return false; 
        } 
        if(this.gameEndData.m_is_berserk != 1) { 
            this.allWinScore = this.gameEndData.m_lottery_size+this.allWinScore; 
        } 
        this.showCenterWinScore(this.allWinScore); 
        this.needPlayinfScore = this.allWinScore; 
        this.winAniIdx = -1; 
        let timers = Math.floor(this.needPlayinfScore * this.MAX_LINE / this.gameConfig.nJetton[this.curBetIndex]); 
        this.playSoundByTimes(timers); 
        if(this.winAniIdx >= 0) { 
            this.showResultPanel(); 
        }else{ 
            this.delayStartNextRoll(1); 
        } 
        this._currentScore = this._lastScore; 
        this.upPlayerScore(this._currentScore); 

        return true; 
    }

    pickOneResult () {
        
        if(this.judgeFuncArr.length <= 0) { 
            this.delayStartNextRoll(1); 
            return; 
        } 
        while(this.judgeFuncArr.length > 0) { 
            if(this.judgeFuncArr.shift().call(this)){ 
                break; 
            } 
        }; 
    }

    showCenterWinScore (score: any) {
        let nnode = this.node.getChildByName("RoomInfoNode").getChildByName("img_1"); 
        nnode.getChildByName("winNode").active = true; 
        let tempScore = score  == 0 ? score : Number(score/100).toFixed(2)
        tempScore = parseFloat(tempScore.toString()).toString();
        nnode.getChildByName("winNode").getChildByName("score").getComponent(Label).string = GlobalUserItem.getCurrentTagStr()+':'+ tempScore  //GameTool.formatString2Score(score); 
    }

    showGameEnd () {
        this._gameEnd = true; 
        this.changeGameState(2); 
        log('showGameEnd') 
        this.pickOneResult(); 
        return; 
        if(this.gameEndData.m_ruyi == 1) { 
            this.winAniIdx = 4; 
            this.needPlayinfScore = this.gameEndData.m_deposit_lotttery; 
            this.showResultPanel(); 
        }else if(this.gameEndData.m_is_berserk == 1) { 
            this.smallPanel.showPanel(this.gameEndData.m_berserk_data); 
        }else if(this._bFreeState == 1) { 
            this.showGetFreeTimes(this.gameEndData.cbFreeAdd); 
        }else if(this.winAniIdx < 0 || this._bSpecialGame){ 
            log('delayStartNextRoll') 
            this.delayStartNextRoll(1); 
        } 
    }

    onClickSkip () {
        this.playButtonEffect(); 
        let scoreNode = this.resultNode.getChildByName("mask").getChildByName("scoreNode"); 
        this.skipScoreAdd(scoreNode.getChildByName("score").getComponent(Label),scoreNode.getChildByName("score2").getComponent(Label)) 
    }
    public isPlayingScoreAddAni = false
    showResultPanel () {
        this.changeGameState(3); 
        this.resultNode.active = true; 
        let node = this.resultNode.getChildByName("mask"); 
        let goldNode = node.getChildByName("goldani"); 
        let ssNode = node.getChildByName("scoreNode"); 
        let sNode = ssNode.getChildByName("score"); 
        let sNode2 = ssNode.getChildByName("score2"); 
        let sLabel = sNode.getComponent(Label); 
        let sLabel2 = sNode2.getComponent(Label); 
        let aniNode1 = node.getChildByName("wani"); 
        aniNode1.active = true; 
        goldNode.active = true; 
        ssNode.active = false; 
        let anii = aniNode1.getComponent(sp.Skeleton); 
        anii.skeletonData = this.winSpineData[this.winAniIdx]; 
        if(this.winAniIdx > 0) { 
            let gAni = goldNode.getComponent(sp.Skeleton); 
            gAni.clearTracks(); 
            gAni.setAnimation(0, 'a'+(this.winAniIdx>3?3:this.winAniIdx), true); 
        }else{ 
            goldNode.active = false; 
        } 
        this.isPlayingScoreAddAni = true; 
        anii.clearTracks(); 
        anii.setAnimation(0, "a1", false); 
        anii.addAnimation(0, "a2", true); 
       // this.resultNode.stopAllActions(); 
       Tween.stopAllByTarget(this.resultNode)
        tween(this.resultNode) 
            .delay(0.3) 
            .call(()=>{ 
                ssNode.active = true; 
                sLabel.string = '0'; 
                sLabel2.string = '.00'; 
                this.playScoreAddAni(sLabel, sLabel2); 
            }) 
            .start() 
    }
    playScoreAddAni(sLabel: any, sLabel2: any) {
        let start = 0;
        let bet = this.gameConfig.nJetton[this.curBetIndex];
        let endScore = Number((this.needPlayinfScore / 100).toFixed(2))//Number(GameTool.formatString2Score(this.needPlayinfScore));
        let add = bet / 100 / this.MAX_LINE;
        this.upScoreLabel = () => {
            start += add;
            if (start >= endScore) {
                this.skipScoreAdd(sLabel, sLabel2);
            } else {
                sLabel.string = Math.floor(start);
                sLabel2.string = (((start - Math.floor(start)).toFixed(2)).toString()).slice(1);
            }
        }
        if (this.upScoreLabel) {
            this.unschedule(this.upScoreLabel);
        }
        this.schedule(this.upScoreLabel, 0.01);
    }

    skipScoreAdd(sLabel: any, sLabel2: any) {
        if (this.upScoreLabel) {
            this.unschedule(this.upScoreLabel);
        }
        let score =Number((this.needPlayinfScore / 100).toFixed(2))// Number(GameTool.formatString2Score(this.needPlayinfScore));
        sLabel.string = Math.floor(score);
        sLabel2.string = (((score - Math.floor(score)).toFixed(2)).toString()).slice(1);
        this.changeSkipBtnState(false);
        this.delayStartNextRoll(1);
        this.isPlayingScoreAddAni = false; 
    }
    // skipScoreAdd (sLabel: any, sLabel2: any) {
    //    // this._super(sLabel, sLabel2); 
    //    super.skipScoreAdd(sLabel, sLabel2);
    //     this.isPlayingScoreAddAni = false; 
    // }

    hideResultPanel () {
        this.resultNode.active = false; 
        this.pickOneResult(); 
    }

    changeSkipBtnState (bShow: any) {
    }

    onClickResultMask () {
        if(this.isPlayingScoreAddAni) { 
            this.onClickSkip(); 
        }else{ 
            this.hideResultPanel(); 
        } 
    }

    showGameWinScore () {
        //(this.needPlayinfScore / 100)
        this.winAniIdx = -1; 
       // log("此物有毒 AAAAA  this.allWinScore:"+this.allWinScore) 
       // log("此物有毒 BBBBB  this.gameEndData.m_deposit_lotttery:"+this.gameEndData.m_deposit_lotttery) 
       // log("此物有毒 CCCCC  this.gameEndData.m_lottery_size:"+this.gameEndData.m_lottery_size) 
        let deposit_lotttery =this.gameEndData.m_deposit_lotttery// Number((this.gameEndData.m_deposit_lotttery/100).toFixed(2))
        let lottery_size = this.gameEndData.m_lottery_size//Number((this.gameEndData.m_lottery_size/100).toFixed(2))
        let score = this.allWinScore + deposit_lotttery + lottery_size
      //  log("showGameWinScore:"+score) 
      //  log("此物有毒 DDDDD GameTool.formatString2Score(score) = "+GameTool.formatString2Score(score))
        let nnode = this.node.getChildByName("RoomInfoNode").getChildByName("img_1"); 
        nnode.getChildByName("winNode").active = true; 
     //   nnode.getChildByName("winNode").getChildByName("score").getComponent(Label).string = 'R$:'+GameTool.formatString2Score(score); 
     let tempScore = score  == 0 ? score : Number(score/100).toFixed(2) 
     tempScore = parseFloat(tempScore.toString()).toString();
     nnode.getChildByName("winNode").getChildByName("score").getComponent(Label).string = GlobalUserItem.getCurrentTagStr()+':'+ tempScore
        if(this._bSpecialGame) {    
            return; 
        } 
    }

    delayStartNextRoll (delayTime: any) {
        if(this._bFreeEnd) { 
            this._bSpecialGame = false; 
        } 
        if(!this._bSpecialGame) { 
            this._nFreeTotal = 0; 
            this.freeLeftNode.active = false; 
        } 
        this.changeGameState(0); 
        this.resetAllBtn(); 
        //this.node.stopAllActions(); 
        Tween.stopAllByTarget(this.node)
        tween(this.node) 
            .delay(delayTime) 
            .call(()=>{ 
                if(this._bAutoGame || this._bSpecialGame){    //自动游戏时 
                    this.onStartRoll(); 
                }else{ 
                    this.resetAllBtn(); 
                } 
            }) 
            .start() 
    }
    public freeTipTime = 0
    showGetFreeTimes (times: any) {
        this.playEffect("freegame"); 
        let freeNode = this.node.getChildByName("freeNode"); 
        let aniNode = freeNode.getChildByName("mask"); 
        freeNode.active = true; 
        this.freeTipNode.active = false; 
        let ani = aniNode.getComponent(sp.Skeleton); 
        ani.setAnimation(0, "2a", false); 
        ani.addAnimation(0, "2b", true); 
        this._bSpecialGame = true; 
        let sstr = aniNode.getChildByName("s"); 
        sstr.getComponent(Label).string = times; 
        sstr.scale = v3(0,0,0); 
        let btn = aniNode.getChildByName("btn"); 
        btn.scale =v3(0,0,0); 
        // aniNode.stopAllActions(); 
        Tween.stopAllByTarget(aniNode)
        tween(aniNode) 
            .delay(0.5) 
            .call(()=>{ 
                this.freeTipTime = 5; 
                this.freeTipNode.active = true; 
                this.freeTipLabel.string = "continuar após "+this.freeTipTime+" segundos"; 
                this.schedule(this.playFreeTimeDec, 1); 
                //sstr.stopAllActions(); 
                Tween.stopAllByTarget(sstr)
                sstr.scale =v3(0,0,0) ; 
                tween(sstr) 
                    // .to(0.2, {scale: 1.2}) 
                    // .to(0.1, {scale: 1}) 
                    .to(0.2, {scale: v3(1.2,1.2,1.2)}) 
                    .to(0.1, {scale: v3(1,1,1)}) 
                    .start() 
            }) 
            .delay(0.1) 
            .call(()=>{ 
                //btn.stopAllActions(); 
                Tween.stopAllByTarget(btn)
                btn.scale =v3(0,0,0) ; 
                tween(btn) 
                    // .to(0.2, {scale: 1.2}) 
                    // .to(0.1, {scale: 1}) 
                    .to(0.2, {scale: v3(1.2,1.2,1.2)}) 
                    .to(0.1, {scale: v3(1,1,1)}) 
                    .start() 
            }) 
            .start() 
    }

    playFreeTimeDec () {
        this.freeTipTime--; 
        this.freeTipLabel.string = "continuar após "+this.freeTipTime+" segundos"; 
        if(this.freeTipTime <= 0) { 
            this.freeTipNode.active = false; 
            this.unschedule(this.playFreeTimeDec); 
            if(this.node.getChildByName("freeWin").active) { 
                this.hideFreeWin(); 
            }else if(this.node.getChildByName("freeNode").active) { 
                this.onClickFreeWinStart() 
            } 
        } 
    }

    showFreeWin () {
        this.playEffect("freewin"); 
        let freeNode = this.node.getChildByName("freeWin"); 
        let aniNode = freeNode.getChildByName("mask"); 
        freeNode.active = true; 
        let ani = aniNode.getComponent(sp.Skeleton); 
        ani.setAnimation(0, "1a", false); 
        ani.addAnimation(0, "1b", true); 
        this._bSpecialGame = false; 
        let sstr = aniNode.getChildByName("score1"); 
        sstr.getComponent(Label).string = (this.needPlayinfScore / 100).toFixed(2)//GameTool.formatString2Score(this.needPlayinfScore); 
        sstr.scale = v3(0,0,0); 
        let btn = aniNode.getChildByName("btn"); 
        btn.scale = v3(0,0,0); 
        //aniNode.stopAllActions();  
        Tween.stopAllByTarget(aniNode)
        tween(aniNode) 
            .delay(0.5) 
            .call(()=>{ 
                if(this._bAutoGame) { 
                    this.freeTipTime = 5; 
                    this.freeTipNode.active = true; 
                    this.freeTipLabel.string = "continuar após "+this.freeTipTime+" segundos"; 
                    this.schedule(this.playFreeTimeDec, 1); 
                } 
                //sstr.stopAllActions(); 
                Tween.stopAllByTarget(sstr)
                sstr.scale = v3(0,0,0);
                tween(sstr) 
                    // .to(0.2, {scale: 1.2}) 
                    // .to(0.1, {scale: 1}) 
                    .to(0.2, {scale: v3(1.2,1.2,1.2)}) 
                    .to(0.1, {scale: v3(1,1,1)}) 
                    .start() 
            }) 
            .delay(0.1) 
            .call(()=>{ 
               // btn.stopAllActions(); 
               Tween.stopAllByTarget(btn)
                btn.scale = v3(0,0,0);
                tween(btn) 
                    // .to(0.2, {scale: 1.2}) 
                    // .to(0.1, {scale: 1}) 
                    .to(0.2, {scale: v3(1.2,1.2,1.2)}) 
                    .to(0.1, {scale: v3(1,1,1)}) 
                    .start() 
            }) 
            .start() 
        return; 
        let winNode = this.node.getChildByName("freeWin"); 
        winNode.active = true; 
        let node = winNode.getChildByName("mask"); 
        let scoreNode = node.getChildByName("score1"); 
        scoreNode.active = true; 
        this.playFreeWinAddAni(scoreNode.getComponent(Label)); 
        this.isPlayingScoreAddAni = true; 
    }

    hideFreeWin () {
        this.freeTipNode.active = false; 
        this.unschedule(this.playFreeTimeDec); 
        this.playButtonEffect(); 
        let winNode = this.node.getChildByName("freeWin"); 
        let aniNode = winNode.getChildByName("mask"); 
        //winNode.stopAllActions(); 
        Tween.stopAllByTarget(winNode)
        winNode.active = true; 
        let ani = aniNode.getComponent(sp.Skeleton); 
        ani.setAnimation(0, "1c", false); 
        ani.setCompleteListener(()=>{ 
            ani.setCompleteListener(null); 
            winNode.active = false; 
            this.delayStartNextRoll(0.5); 
        }); 
        let sstr = aniNode.getChildByName("score1"); 
        let btn = aniNode.getChildByName("btn"); 
        //aniNode.stopAllActions(); 
        Tween.stopAllByTarget(aniNode)
        tween(aniNode) 
            .delay(0.1) 
            .call(()=>{ 
                // btn.stopAllActions(); 
                Tween.stopAllByTarget(btn)
                btn.scale = v3(1,1,1);
                tween(btn) 
                    // .to(0.1, {scale: 1.2}) 
                    // .to(0.2, {scale: 0}) 
                    .to(0.1, {scale: v3(1.2,1.2,1.2)}) 
                    .to(0.2, {scale: v3(0,0,0)}) 
                    .start() 
            }) 
            .delay(0.4) 
            .call(()=>{ 
                //sstr.stopAllActions(); 
                Tween.stopAllByTarget(sstr)
                sstr.scale = v3(1,1,1);
                tween(sstr) 
                    // .to(0.1, {scale: 1.2}) 
                    // .to(0.2, {scale: 0}) 
                    .to(0.1, {scale: v3(1.2,1.2,1.2)}) 
                    .to(0.2, {scale: v3(0,0,0)}) 
                    .start() 
            }) 
            .start() 
    }

    onClickJackpotMask () {
        if(this.isPlayingScoreAddAni) { 
            this.onClickSkipFreeWin(); 
        } 
    }

    onClickSkipFreeWin () {
        if(this.isPlayingScoreAddAni) { 
            let winNode = this.node.getChildByName("freeWin").getChildByName("mask"); 
            this.skipFreeWinAdd(winNode.getChildByName("score1").getComponent(Label)); 
        } 
    }

    onClickFreeWinStart () {
        this.freeTipNode.active = false; 
        this.unschedule(this.playFreeTimeDec); 
        let freeNode = this.node.getChildByName("freeNode"); 
        let aniNode = freeNode.getChildByName("mask"); 
        freeNode.active = true; 
        let ani = aniNode.getComponent(sp.Skeleton); 
        ani.setAnimation(0, "2c", false); 
        ani.setCompleteListener(()=>{ 
            ani.setCompleteListener(null); 
            freeNode.active = false; 
            this.onStartRoll(); 
        }); 
        let sstr = aniNode.getChildByName("s"); 
        let btn = aniNode.getChildByName("btn"); 
        //aniNode.stopAllActions(); 
        Tween.stopAllByTarget(aniNode)
        tween(aniNode) 
            .delay(0.1) 
            .call(()=>{ 
               // btn.stopAllActions(); 
                Tween.stopAllByTarget(btn)
                btn.scale =  v3(1,1,1);
                tween(btn) 
                    // .to(0.1, {scale: 1.2}) 
                    // .to(0.2, {scale: 0}) 
                    .to(0.1, {scale: v3(1.2,1.2,1.2)}) 
                    .to(0.2, {scale: v3(0,0,0)}) 
                    .start() 
            }) 
            .delay(0.4) 
            .call(()=>{ 
                //sstr.stopAllActions(); 
                Tween.stopAllByTarget(sstr)
                sstr.scale =v3(1,1,1);
                tween(sstr) 
                    // .to(0.1, {scale: 1.2}) 
                    // .to(0.2, {scale: 0}) 
                    .to(0.1, {scale: v3(1.2,1.2,1.2)}) 
                    .to(0.2, {scale: v3(0,0,0)}) 
                    .start() 
            }) 
            .start() 
    }
    public upFreeWinLabel = null
    playFreeWinAddAni (sLabel: any) {
        let start = 0; 
        let bet = this.gameConfig.nJetton[this.curBetIndex]; 
        let endScore = Number((this.needPlayinfScore / 100).toFixed(2))//Number(GameTool.formatString2Score(this.needPlayinfScore)); 
        let add = parseFloat(""+bet/100/this.MAX_LINE); 
        this.upFreeWinLabel = ()=>{ 
            start += add; 
            if(start >= endScore) { 
                this.skipFreeWinAdd(sLabel); 
            }else{ 
                sLabel.string = parseFloat(""+start).toFixed(2); 
            } 
        } 
        if(this.upFreeWinLabel) { 
            this.unschedule(this.upFreeWinLabel); 
        }  
        this.schedule(this.upFreeWinLabel, 0.01); 
    }

    skipFreeWinAdd (sLabel: any) {
        if(this.upFreeWinLabel) { 
            this.unschedule(this.upFreeWinLabel); 
        } 
        this.isPlayingScoreAddAni = false; 
        let score = this.needPlayinfScore; 
        sLabel.string = ((this.needPlayinfScore / 100).toFixed(2))//GameTool.formatString2Score(score); 
        let node = this.node.getChildByName("freeWin"); 
        node.getChildByName("mask").getChildByName("btn").active = true; 
    }

    changeFreeWinBtn (bSkip: any) {
        let winNode = this.node.getChildByName("freeWin").getChildByName("mask"); 
        winNode.getChildByName("btn_start").active = !bSkip; 
        winNode.getChildByName("btn_skip").active = bSkip; 
    }

    changeBtnState (bEnd: any) {
        this.startBtn.active = !bEnd; 
    }

    addOneRecord (info: any) {
        let item = instantiate(this.recordClone); 
        item.getChildByName("time").getComponent(Label).string = GameTool.formatDate(new Date(info.nTime*1000)); 
        item.getChildByName("bet").getComponent(Label).string = GameTool.formatString2Score(info.nBet); 
        let win = info.nBet+info.nWinLost; 
        item.getChildByName("win").getComponent(Label).string = GameTool.formatString2Score(win); 
        item.active = true; 
        item.parent = this.recordContent; 
    }

    showRecordsPanel () {
        this.recordContent.removeAllChildren(); 
        for(let i = 0; i < this._gameRecords.length; ++i) { 
            let info = this._gameRecords[i]; 
            let item = instantiate(this.recordClone); 
            item.getChildByName("time").getComponent(Label).string = GameTool.formatDate(new Date(info.nTime*1000)); 
            item.getChildByName("bet").getComponent(Label).string = GameTool.formatString2Score(info.nBet); 
            let win = info.nBet+info.nWinLost; 
            item.getChildByName("win").getComponent(Label).string = GameTool.formatString2Score(win); 
            item.active = true; 
            item.parent = this.recordContent; 
        } 
        this.recordPanel.active = true; 
    }

    onClickQuick (event: any) {
        this.playButtonEffect(); 
        this._bAutoGame = event.target.getComponent(Toggle).isChecked; 
        this._nAutoCount = -1; 
    }
    public _menuLayer: Node = null;
    onClickMenu () {
        this.playButtonEffect(); 
        if (!this._menuLayer) {
            this._menuLayer = instantiate(this.m_gameMenu);

            this._menuLayer.getComponent(GameMenu).setCloseFunc(() => {
                this.node.getChildByName("MenuNode").active = false;
            })
            this._menuLayer.getComponent(GameMenu).onBtnBangZhu = () => {
                this.showRule()
            }
            this._menuLayer.getComponent(GameMenu).onClickLeave = () => {
                if (!this._gameEnd || this._nFreeCount > 0) {
                    ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("gameComStr"));
                    return;
                }
                GameFrameEngine.getInstance().StandUp(1);
                SceneManager.getInstance().showWaitLayer()
            }

            this._menuLayer.position = v3(0,0,0)
            this.node.getChildByName("MenuNode").addChild(this._menuLayer)
        }
        this.node.getChildByName("MenuNode").active = true;
        // UIHelper.loadRes('GamePrefabs/Public/GameMenu', cc.Prefab, (prefab)=>{ 
        //     if (!this._ruleNode) { 
        //         this._ruleNode = cc.instantiate(prefab); 
        //         this._ruleNode.parent = this.node.getChildByName("MenuNode"); 
        //     } 
        //     this._ruleNode.getComponent("GameMenu").show(); 
        //     this._ruleNode.getComponent("GameMenu").onBtnBangZhu = ()=>{ 
        //         this.showRule(); 
        //     } 
        // }) 
    }

    onHideRule () {
        this.ruleNode.active = false; 
    }

    showRule () {
       // Global.print("展示规则"); 
        // if(this._ruleNode) { 
        //     this._ruleNode.active = false; 
        // } 
        if (this._menuLayer) {
            this._menuLayer.parent.active = false;
        }
        this.ruleNode.active = true; 
    }

    onClickSet () {
        this.playButtonEffect(); 
        this.setPanel.active = true; 
        this.changeAudioBtnState(); 
    }

    showCenterNormal () {
        if(this._bSpecialGame) return; 
        this.allWinScore = 0; 
        this.node.getChildByName("RoomInfoNode").getChildByName("img_1").getChildByName("winNode").active = true; 
        this.node.getChildByName("RoomInfoNode").getChildByName("img_1").getChildByName("winNode").getChildByName("score").getComponent(Label).string = GlobalUserItem.getCurrentTagStr() + ":0" 
    }

    onClickRule () {
        this.playButtonEffect(); 
        // UIHelper.loadRes('resourcesPrefab/ruleNode', cc.Prefab, (prefab)=>{ 
        //     if (!this._ruleNode) { 
        //         this._ruleNode = cc.instantiate(prefab); 
        //         this._ruleNode.parent = this.node; 
        //     } 
        //     this._ruleNode.getComponent("FruitRule").show(); 
        // }) 
    }

    playSoundByTimes (_times: any) {
        if(_times <= 0) return; 
        log("winTimes:"+_times) 
        let id = 1; 
        if(_times > this.MAX_LINE*120){ 
            id = 15; 
            this.winAniIdx = 3; 
        }else if(_times > this.MAX_LINE*100){ 
            id = 14; 
            this.winAniIdx = 3; 
        }else if(_times > this.MAX_LINE*80){ 
            id = 13; 
            this.winAniIdx = 3; 
        }else if(_times > this.MAX_LINE*64){ 
            id = 12; 
            this.winAniIdx = 3; 
        }else if(_times > this.MAX_LINE*48){ 
            id = 11; 
            this.winAniIdx = 3; 
        }else if(_times > this.MAX_LINE*32){ 
            id = 10; 
            this.winAniIdx = 3; 
        }else if(_times > this.MAX_LINE*20){ 
            id = 9; 
            this.winAniIdx = 3; 
        }else if(_times > this.MAX_LINE*12){ 
            id = 8; 
            this.winAniIdx = 3; 
        }else if(_times > this.MAX_LINE*8){ 
            id = 5; 
            this.winAniIdx = 2; 
        }else if(_times > this.MAX_LINE*4){ 
            id = 4; 
            this.winAniIdx = 1; 
        }else if(_times > this.MAX_LINE*2){ 
            id = 3; 
            this.winAniIdx = 0; 
        }else if(_times > this.MAX_LINE){ 
            id = 2; 
            this.winAniIdx = -1; 
        } 
        this.playEffectByID(this.winAniIdx); 
    }

    playEffectByID (id: any) {
        let audioC = this.audioArr[id]; 
        if(audioC) { 
            //this.playingEffectID = cc.vv.audioMgr.playEffectByAudioClip(audioC); 
            AudioPlay.getInstance().playEffect1(audioC)
            this.playingEffectID = id
        } 
    }

    playButtonEffect () {
        this.playEffect("button"); 
    }

    playEffect(effName: any, needStop = false) {
        log("[playEffect] todo")
        // if(needStop) 
        // vv.audioMgr.stopAllEffects(); 
        // vv.audioMgr.playSFX(effName);  
       // log("playEffect》》》》》》》  effName = "+effName)
        AudioPlay.getInstance().playEffect(`audio/${effName}`, false, TREASURE_BD_NAME);
    }
    upPlayerScore (score: any) {
        // cc.vv.globalUserInfo.setUserScore(score); 
        // this.playerScore.string = Global.formatString2Score(score); 
      this.playerScore.string = Number(score).toFixed(2) + ""
    }
    
}
