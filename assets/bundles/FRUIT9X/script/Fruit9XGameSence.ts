
import { _decorator, Node, sp, AudioClip, log, tween, Tween, v3, Sprite, Label, Game, instantiate, Toggle, Prefab } from 'cc';
import { LBGameBase } from '../../Hall/script/Game/LB/LBGameBase';
import { AudioPlay } from '../../../Script/External/AudioPlay';
import { CMD_F9_GameConfig, CMD_F9_GameJackPot, CMD_F9_GameResult, FRUIT9X_BUNDLE_NAME, FRUIT9X_EVENT_CONFIG } from './Fruit9XGameProtocol';
import { Fruit9XSocketManager } from './Manager/Fruit9XSocketManager';
import GameTool from '../../../Script/Game/GameTool';
import { HeadSprite } from '../../../Script/External/HeadSprite';
import { GameMenu } from '../../Hall/prefabs/game/GameMenu';
import { ExternalFun } from '../../../Script/External/ExternalFun';
import { GameFrameEngine } from '../../../Script/Model/GameFrameEngine';
import { Fruit9xEventManager } from './Manager/Fruit9xEventManager';
import { MyEvent } from '../../../Script/Model/EventTargetManager';
import { Fruit9XItem } from './Fruit9XItem';
import { Fruit9XRollPanel } from './Fruit9XRollPanel';
import { GlobalUserItem } from '../../../Script/Model/GlobalUserItem';
import SceneManager from '../../../Script/Model/SceneManager';
import { GlobalLanText } from 'db://assets/Script/Lan/GlobalLanText';

const { ccclass, menu, property } = _decorator;
const ShowNextJackpotTime = 10;
@ccclass('Fruit9XGameSence')
@menu('Game/Fruit9X/GameSence')
export class Fruit9XGameSence extends LBGameBase {
    @property(Node)
    public freeLeftNode: Node = null;
    @property(Node)
    public ruleNode: Node = null;
    @property([sp.SkeletonData])
    public winSpineData: Array<sp.SkeletonData> = [];
    @property([AudioClip])
    public audioArr: Array<AudioClip> = [];
    @property(Node)
    public jackpotNode: Node = null;
    @property(Node)
    public jackpotNumClone: Node = null;
    @property([Node])
    public jackpotNums: Array<Node> = [];
    @property(Node)
    public rightJackpotNode: Node = null;
    @property(Node)
    public rightJackpotPlayer1: Node = null;
    @property(Node)
    public rightJackpotPlayer2: Node = null;
    @property(Node)
    public rightJackpotPanel: Node = null;
    @property(Node)
    public rightJackPotClone: Node = null;
    @property(Node)
    public rightJackPotShowNode: Node = null;
    @property(Node)
    public rightJackPotContent: Node = null;

    @property(Prefab)
    public m_gameMenu: Prefab = null;

    // @property(Node)
    // public m_testMNode:Node = null;

    public rollPanel: Fruit9XRollPanel = null;
    public delayNextTime = 0;
    update(dt: any) {
        if (this.delayNextTime <= 0) {
            this.jumpNextJackpot();
        } else {
            this.delayNextTime -= dt;
        }
    }

    public jackpotScore = 0;
    public jackpotNumPositionY = []
    public jackpotRecord = [];

    onLoad() {
        super.onLoad();
        this.LG_PATH_SC = "LB-Fruit9X/";
        this.jackpotScore = -1;
        this.jackpotNumPositionY = [
            { y1: -253, y2: 298 },//0 
            { y1: -197, y2: 354 },//1 
            { y1: -142, y2: 409 },//2 
            { y1: -87, y2: 464 },//3 
            { y1: -32, y2: 519 },//4 
            { y1: -529, y2: 23 },//5 
            { y1: -474, y2: 78 },//6 
            { y1: -418, y2: 133 },//7 
            { y1: -362, y2: 188 },//8 
            { y1: -307, y2: 244 },//9 
        ];
        let des = [0, 0, 0];
        let k = des.length - 1;
        for (let i = 8; i >= 0; --i, --k) {
            let ln = this.jackpotNums[i];
            if (ln) {
                if (k >= 0) {
                    ln.active = true;
                    let info = this.jackpotNumPositionY[des[k]];
                    // ln.y = info.y1;
                    ln.position = v3(ln.position.x, info.y1)
                } else {
                    ln.active = false;
                }
            }
        }
        this.jackpotRecord = [];
    }

    public allWinScore = 0;
    public nowShowIdx = 0;
    start() {
        super.start();
        // let player = this.getSelfPlayer(); 
        // if(player) 
        //     this._lastScore = player.getUserScore(); 
        this._lastScore = GlobalUserItem.lUserScore
        this._currentScore = GlobalUserItem.lUserScore;
        this.upPlayerScore(this._lastScore);
        this.allWinScore = 0;
        // vv.audioMgr.playBGM("bgm"); 
        AudioPlay.getInstance().playMusic("audio/bgm", FRUIT9X_BUNDLE_NAME)
        this.nowShowIdx = 0;
        this.delayNextTime = ShowNextJackpotTime;
        this.jackpotRecord = [];

        // this.getJackpotRecord(); 
        Fruit9XSocketManager.instance.sendGetJackPotRecord();

        Fruit9xEventManager.instance.registerMsg(FRUIT9X_EVENT_CONFIG.EVENT_GAME_SCENE_CONFIG, this.gameSceneConfigCB, this)

        Fruit9xEventManager.instance.registerMsg(FRUIT9X_EVENT_CONFIG.EVENT_GAME_RESULT, this.gameResultCB, this)

        Fruit9xEventManager.instance.registerMsg(FRUIT9X_EVENT_CONFIG.EVENT_GAME_JackPot, this.gameJackPotCB, this)
    }
    gameSceneConfigCB(event:MyEvent){
        let ret:CMD_F9_GameConfig = event.detail as CMD_F9_GameConfig;

        this.gameConfig = ret; 
        log("[gameSceneConfigCB] this.gameConfig",this.gameConfig); 
        this.bets = this.gameConfig.nJetton; 
        this.refrushBet(); 
        this.updateJackpot(this.gameConfig); 
        this.rollPanel.forceStop();
    }

    gameResultCB(event:MyEvent){

        let ret:CMD_F9_GameResult = event.detail as CMD_F9_GameResult;
        this.onRollEndInfo(ret)
    }

    gameJackPotCB(event:MyEvent){
        let ret:CMD_F9_GameJackPot = event.detail as CMD_F9_GameJackPot;
        this.updateJackpot(ret)
    }

    test() {
        // ScenceManager.Instance().setGameComponent(this); 
        // this.gameConfig.nJetton = [50,100,500,5000] 
        // this.bets = [50,100,500,5000] 
        // this._currentScore = vv.globalUserInfo.getUserScore(); 
        // this._lastScore = vv.globalUserInfo.getUserScore(); 
        // this.curBetIndex = 0; 
        // this.leftFreeCount = 0; 
        // vv.needFree = false; 
    }

    addNormalButtonListener() {
        // UIHelper.addButtonListener(this.startBtn, this.node, "LBGameBase", "onClickStart"); 
        // UIHelper.addButtonListener(this.quickBtn, this.node, "LBGameBase", "onClickQuick"); 
        // UIHelper.addButtonListener(this.maxBtn, this.node, "LBGameBase", "onClickMenu"); 
        // UIHelper.addButtonListener(this.addBtn, this.node, "LBGameBase", "onClickAdd"); 
        // UIHelper.addButtonListener(this.delBtn, this.node, "LBGameBase", "onClickDel"); 
        this.startBtn.on(Node.EventType.TOUCH_END, this.onClickStart, this)
        this.quickBtn.on(Node.EventType.TOUCH_END, this.onClickQuick, this)
        this.maxBtn.on(Node.EventType.TOUCH_END, this.onClickMenu, this)
        this.addBtn.on(Node.EventType.TOUCH_END, this.onClickAdd, this)
        this.delBtn.on(Node.EventType.TOUCH_END, this.onClickDel, this)

        // this.m_testMNode.on(Node.EventType.TOUCH_END, this.onClickTest, this)
    }
    onClickTest(){
        log("[onClickTest]")
    }
    addSetBtnListener() {
    }

    initStartTouchEvent() {
    }

    testResult() {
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
        // if(i == 2 && j > 1 && vv.needFree) { 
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
        // vv.globalUserInfo.setUserScore(this._lastScore*100); 
        // setTimeout(()=>{ 
        // this.onRollEndInfo(data); 
        // }, 300); 
    }

    getRandomValue(i: any = null) {
        if (i > 0) {
            return this.rollPanel.getRandomValue();
        }
        let ddd = Math.floor(Math.random() * 100);
        if (ddd > 90) {
            return ddd % 2 + 10;
        }
        return ddd % 9;
    }

    // todo
    onEventSceneMessage(gameStatus: any, lookonUser: any, data: any) {
        // Global.print("GameSence onEventSceneMessage 场景消息  "); 
        // var arr = new DataView(data.slice(0, 8)); 
        // var dataView = new DataView(data.slice(8)); 
        // var msgHead = { m: arr.getUint16(4, true), s: arr.getUint16(6, true), d: null }; 
        // arr = null; 
        // this.gameConfig = AnalyzeXieYi.analyze_GameConfig(dataView); 
        // Global.print(this.gameConfig); 
        // this.bets = this.gameConfig.nJetton; 
        // this.refrushBet(); 
        // this.updateJackpot(this.gameConfig); 
        // this.rollPanel.forceStop(); 
    }

    // todo
    onEventGameMessage(data: any) {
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
        // Global.print("JACKPOT");  
        // this.updateJackpot(msg); 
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

    updateJackpot(data: any) {
        data.lJackPot = GameTool.getMul100(data.lJackPot);
        log("[updateJackpot] data:" + JSON.stringify(data));
        if ((this.jackpotScore == -1) || (this.jackpotScore > data.lJackPot)) {
            let des = this.getNeedShowValue(data.lJackPot).split('');
            let k = des.length - 1;
            for (let i = 8; i >= 0; --i, --k) {
                let ln = this.jackpotNums[i];
                if (ln) {
                    if (k >= 0) {
                        ln.active = true;
                        let info = this.jackpotNumPositionY[des[k]];
                        // ln.y = info.y1;
                        ln.position = v3(ln.position.x, info.y1);
                    } else {
                        ln.active = false;
                    }
                }
            }
        } else { //播放动画 
            let des = this.getNeedShowValue(data.lJackPot).split('');
            let k = des.length - 1;
            for (let i = 8; i >= 0; --i, --k) {
                let ln = this.jackpotNums[i];
                if (ln) {
                    if (k >= 0) {
                        ln.active = true;
                        this.roll2Num(ln, des[k], 1 - i * 0.1);
                    } else {
                        ln.active = false;
                    }
                }
            }
        }
        this.jackpotScore = data.lJackPot;
    }

    roll2Num(node: Node, num: any, times: any) {
        let y = node.position.y;
        let dYs = this.jackpotNumPositionY[num];
        let dy = dYs.y1;
        if (y > dy) {
            dy = dYs.y2;
        }
        // node.stopAllActions(); 
        Tween.stopAllByTarget(node)
        tween(node)
            // .to(times, {y: dy}) 
            .to(times, { position: v3(node.position.x, dy) })
            .call(() => {
                // node.y = dYs.y1; 
                node.position = v3(node.position.x, dYs.y1)
            })
            .start()
    }

    showDebugRewardInfo() {
        log("[showDebugRewardInfo] todo")
        // let count = this.gameEndData.m_line_count; 
        // let lineid = this.gameEndData.m_line_id; 
        // let str = "中奖信息：" + count + "条线["; 
        // for(let i = 0; i < count; ++i) { 
        // str += (lineid[i]+1) + ','; 
        // } 
        // str += ']'; 
        // str += this.gameEndData.m_kongming == 1 ? "\n中免费次数" : ""; 
        // const infoNode = find("ControlInfo/info", this.node); 
        // infoNode.getChildByName("reward").getComponent(RichText).string = str; 
    }

    onEventGameRecord(data: any) {
        // let dd = AnalyzeXieYi.analyze_Record(data); 
        // this._gameRecords.push(dd); 
        // this.addOneRecord(dd); 
    }

    onEventJackpotRecord(data: any) {
        // let dd = AnalyzeXieYi.analyze_JackpotRecord(data); 
        this.jackpotRecord.push(data);
        log("[onEventJackpotRecord] data", data);
        if (this.jackpotRecord.length == 1) {
            this.showWithNowIdx();
        }
    }

    onSocketHorseMessage(data: any) {
        // todo ??
        // super.onSocketHorseMessage(data); 
        this.rightJackpotPanel.active = false;
        this.jackpotRecord.splice(0);
        this.nowShowIdx = 0;

        // this.getJackpotRecord(); 
        Fruit9XSocketManager.instance.sendGetJackPotRecord()
    }

    showWithNowIdx() {
        if (this.jackpotRecord.length <= 0) {
            return;
        }
        if (this.nowShowIdx >= this.jackpotRecord.length) {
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

    jumpNextJackpot() {
        if (this.jackpotRecord.length < 2) {
            return;
        }
        this.nowShowIdx++;
        if (this.nowShowIdx >= this.jackpotRecord.length) {
            this.nowShowIdx = 0;
        }
        let info = this.jackpotRecord[this.nowShowIdx];
        let node1: Node = null;
        let node2: Node = null;
        if (this.rightJackpotPlayer1.position.y > this.rightJackpotPlayer2.position.y) {
            node1 = this.rightJackpotPlayer1;
            node2 = this.rightJackpotPlayer2;
        } else {
            node1 = this.rightJackpotPlayer2;
            node2 = this.rightJackpotPlayer1;
        }
        this.setItemInfos(node2, info);
        // node1.stopAllActions();
        // node2.stopAllActions();
        Tween.stopAllByTarget(node1)
        Tween.stopAllByTarget(node2)

        tween(node1)
            // .to(1, { y: 60 })
            .to(1, { position: v3(node1.position.x, 60) })
            .call(() => {
                // node1.y = -60;
                node1.position = v3(node1.position.x, -60)
            })
            .start()
        tween(node2)
            .to(1, { position: v3(node2.position.x, 0) })
            .start()
        this.delayNextTime = ShowNextJackpotTime;
    }

    setItemInfos(node: Node, info: any) {
        if (!node || !info) {
            return;
        }
        node.active = true;
        // node.getChildByName("head").getChildByName("spr").getComponent(Sprite).spriteFrame = vv.globalUserInfo.getHeadSpriteFrameByFaceID(info.cbFaceID);
        let uItem = {
            dwUserID: 0, dwCustomID: 0, wFaceID: info.cbFaceID
        }
        HeadSprite.showHeadImg(node.getChildByName("head").getChildByName("spr"), uItem)

        node.getChildByName("name").getComponent(Label).string = info.szNickName;
        node.getChildByName("score").getComponent(Label).string = GlobalUserItem.getCurrentTagStr()+':' + GameTool.formatString2Score(info.lLotteryMoney);
    }

    onClickShowJackpotUser() {
        // todo
        log("[onClickShowJackpotUser] todo")
        // Global.showSubgameRank(this); 
    }

    onClickHideJackpotUser() {
        this.rightJackpotPanel.getChildByName("mark").active = false;
        // this.rightJackPotShowNode.stopAllActions();
        Tween.stopAllByTarget(this.rightJackPotShowNode)
        // this.rightJackPotShowNode.scaleY = 1;
        this.rightJackPotShowNode.scale = v3(1, 1, 1)
        tween(this.rightJackPotShowNode)
            .to(0.07, { scale: v3(1, 0, 1) })
            .call(() => {
                this.rightJackpotPanel.active = false;
            })
            .start()
    }

    backHome() {
        // if (CServerItem.get()) { 
        // CServerItem.get().PerformStandUpAction(1); 
        // } else { 
        // this.exitGame(); 
        // } 
        // this._backHome = true; 
        // ScenceManager.Instance().gameBackScence(); 
        // GameManagerBase.Instance().setInGameServerID(-1); 
    }

    exitGameWhenPlaying() {
        // if(!this._gameEnd || this._nFreeCount > 0) { 
        // topTipMsg.showTopTipMsg("O jogo está em andamento e não pode ser encerrado."); 
        // return; 
        // } 
        // if(vv.config.ReviewApk) { 
        // game.end(); 
        // return; 
        // } 
        // this.goldGameLeave(); 
    }

    onClickGoldBuy() {
        // if(vv.config.ReviewApk) return; 
        // vv.GetHallScript().showBuyGold(); 
        log("[onClickGoldBuy] todo")
        this.hideGuideNode();
    }

    ShowGuideNode() {
        // topTipMsg.showTopTipMsg("Não há fichas suficientes para continuar apostando"); 
        // this.quickBtn.getComponent(Toggle).isChecked = false; 
        // this.upBtnInteractable(this.startBtn, true); 
        // this.upBetAddOrDelState(); 
    }

    showBackTips() {
        this.backPanel.active = true;
    }

    hideBackTips() {
        this.playEffect("button");
        this.backPanel.active = false;
    }

    public _bFreeEnd = false;
    public _winTimes = 0;

    onRollEndInfo(data: any) {
        log("[onRollEndInfo]", data);
        this.gameEndData = data;
        if (this._nFreeCount > 0) {
            this.upFreeCount();
        } else {
            this._nFreeTotal = 0;
            this.allWinScore = 0;
        }
        let endSp = data.cbFreeTime > 0;
        this._bFreeEnd = false;
        if (this._bSpecialGame || endSp) {
            this._bSpecialGame = endSp;
            this._nFreeWin += data.m_lottery_size;
            this._bFreeEnd = data.cbFreeTime == 0;
        }
        this._nFreeCount = data.cbFreeTime;
        this._nFreeTotal += data.cbFreeAdd;
        this._bFreeState = data.m_kongming;
        this._winTimes = Math.floor(data.m_lottery_size * this.MAX_LINE * 100 / data.m_chip_size);
        this.rollPanel.setRollDatas(data);
        this.rollPanel.openPrizes(false, this._bQuickGame);
        this.showDebugRewardInfo();
    }

    makeXieYi(m: any, s: any, data: any) {
        // if(m == ProtocolGameServer.MDM_GF_FRAME) { 
        // return //new DataView(arrayBuffer) 
        // } 
        // return MakeXieYi.makeRoll(data); 
    }

    onClickRecord() {
        log("[onClickRecord]")
        this.recordContent.removeAllChildren();
        this._gameRecords.splice(0);
        this.recordPanel.active = true;
        // this.getGameRecord(); 
        Fruit9XSocketManager.instance.sendGetJackPotRecord()
    }

    onSendRoll() {
        // let t = {}; 
        let retN = this.gameConfig.nJetton[this.curBetIndex];
        // this.SendGameSocketData(GameProtocol.SUB_C_LOTTERY, t); 
        Fruit9XSocketManager.instance.sendGetRollResult(retN);
    }

    upLeftCount() {
        this.freeLeftNode.active = this._bSpecialGame;
        if (this._bSpecialGame) {
            this.freeLeftNode.getChildByName("left").getComponent(Label).string = this._nFreeCount + '/' + this._nFreeTotal;
        }
    }

    upFreeCount() {
        let funcNode = this.node.getChildByName("FuncBtnNode");
        let left = funcNode.getChildByName("btn_left");
        left.active = this._nFreeCount > 0;
        left.getChildByName("left").getComponent(Label).string = (this._nFreeCount - 1) + '/' + this._nFreeTotal;
    }

    public playingEffectID = -1;
    onStartRoll() {
        log("[onStartRoll] go")
        if (!this._gameEnd) return;
        // this.node.stopAllActions();
        Tween.stopAllByTarget(this.node)

        this.resetGameView();
        if (this.playingEffectID != -1) {
            // vv.audioMgr.stopSFX(this.playingEffectID);
            AudioPlay.getInstance().stopEffect()
        }
        if (!this.judgeCannotRollGame()) {
            return;
        }
        this._gameEnd = false;
        this.changeGameState(1);
        // if (!vv.audioMgr.resumeBackMusic()) {
        //     vv.audioMgr.playBGM("bgm");
        // }

        // AudioPlay.getInstance().resumeMusic()
        this.upLeftCount();
        this.onSendRoll();
        this.showCenterNormal();
        this.onGameStart();
        this.rollPanel.startRollActions();
    }

    resetGameView() {
        super.resetGameView();
        this.node.getChildByName("freeWin").active = false;
    }

    resetAllBtn() {
        if (this._bAutoGame || this._bSpecialGame) return;
        this.upBtnInteractable(this.startBtn, true);
        this.upBetAddOrDelState();
    }

    onGameStart() {
        this.upBtnInteractable(this.startBtn, false);
        this.upBtnInteractable(this.addBtn, false);
        this.upBtnInteractable(this.delBtn, false);
    }

    public winAniIdx = 0;
    showGameEnd() {
        this._gameEnd = true;
        this.changeGameState(2);
        log('showGameEnd')
        if (this._bFreeState == 1) {
            // vv.audioMgr.pauseBackMusic();

            // AudioPlay.getInstance().pauseMusic()

            this.showGetFreeTimes(this.gameEndData.cbFreeAdd);
        } else if (this.gameEndData.m_ruyi == 1) {
        } else if (this.winAniIdx < 0 || this._bSpecialGame) {
            log('delayStartNextRoll')
            this.delayStartNextRoll(1);
        }
    }

    onClickSkip() {
        this.playButtonEffect();
        let scoreNode = this.resultNode.getChildByName("mask").getChildByName("scoreNode");
        this.skipScoreAdd(scoreNode.getChildByName("score").getComponent(Label), scoreNode.getChildByName("score2").getComponent(Label))
    }

    public isPlayingScoreAddAni = false;
    showResultPanel() {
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
        if (this.winAniIdx > 0) {
            let gAni = goldNode.getComponent(sp.Skeleton);
            gAni.clearTracks();
            gAni.setAnimation(0, 'a' + this.winAniIdx, true);
        } else {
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
            .call(() => {
                ssNode.active = true;
                sLabel.string = '0';
                sLabel2.string = '.00';
                this.playScoreAddAni(sLabel, sLabel2);
            })
            .start()
    }

    skipScoreAdd(sLabel: any, sLabel2: any) {
        super.skipScoreAdd(sLabel, sLabel2);
        this.isPlayingScoreAddAni = false;
    }

    hideResultPanel() {
        this.resultNode.active = false;
    }

    changeSkipBtnState(bShow: any) {
    }

    onClickResultMask() {
        if (this.isPlayingScoreAddAni) {
            this.onClickSkip();
        } else {
            this.hideResultPanel();
        }
    }

    showGameWinScore() {
        this.winAniIdx = -1;
        this.needPlayinfScore = this.gameEndData.m_lottery_size;
        this.allWinScore += this.gameEndData.m_deposit_lotttery + this.gameEndData.m_lottery_size;
        let score = this.gameEndData.m_lottery_size;
        if (this.gameEndData.m_ruyi > 0) {   //彩金池 
            this.winAniIdx = 4;
            this.needPlayinfScore = this.gameEndData.m_deposit_lotttery;
            let nnode = this.node.getChildByName("RoomInfoNode").getChildByName("img_1");
            nnode.getChildByName("winNode").active = true;
            nnode.getChildByName("winNode").getChildByName("score").getComponent(Label).string = GlobalUserItem.getCurrentTagStr()+':' + GameTool.formatString2Score(this.allWinScore);
            this.playEffectByID(4);
            this.showResultPanel();
            return;
        }
        if (this._bSpecialGame) {
            if (this._bFreeState) {
                this.playEffect("freestart");
            }
            let nnode = this.node.getChildByName("RoomInfoNode").getChildByName("img_1");
            nnode.getChildByName("winNode").active = true;
            nnode.getChildByName("winNode").getChildByName("score").getComponent(Label).string = GlobalUserItem.getCurrentTagStr()+':' + GameTool.formatString2Score(this.allWinScore);
            return;
        }
        if (this.gameEndData.m_chip_size == 0) {
            this.needPlayinfScore = this.allWinScore;
            let timers = Math.floor(this.allWinScore * this.MAX_LINE / this.gameConfig.nJetton[this.curBetIndex]);
            this._currentScore = this._lastScore;
            this.upPlayerScore(this._currentScore);
            this.playSoundByTimes(timers);
            let nnode = this.node.getChildByName("RoomInfoNode").getChildByName("img_1");
            nnode.getChildByName("winNode").active = true;
            nnode.getChildByName("winNode").getChildByName("score").getComponent(Label).string = GlobalUserItem.getCurrentTagStr()+':' + GameTool.formatString2Score(this.allWinScore);
            if (this.winAniIdx >= 0) {
                this.showResultPanel();
            }
            return;
        }
        let timers = Math.floor(score * this.MAX_LINE / this.gameConfig.nJetton[this.curBetIndex]);
        this._currentScore = this._lastScore;
        this.upPlayerScore(this._currentScore);
        if (score <= 0) {
            return;
        }
        this.playSoundByTimes(timers);
        let nnode = this.node.getChildByName("RoomInfoNode").getChildByName("img_1");
        nnode.getChildByName("winNode").active = true;
        nnode.getChildByName("winNode").getChildByName("score").getComponent(Label).string = GlobalUserItem.getCurrentTagStr()+':' + GameTool.formatString2Score(this.allWinScore);
        if (this.winAniIdx >= 0) {
            this.showResultPanel();
        }
    }

    delayStartNextRoll(delayTime: any) {
        if (!this._bSpecialGame) {
            this._nFreeTotal = 0;
            this.freeLeftNode.active = false;
        }
        if (this._bFreeEnd) {
            this._bSpecialGame = false;
        }
        this.changeGameState(0);
        this.resetAllBtn();
        // this.node.stopAllActions();
        Tween.stopAllByTarget(this.node)
        tween(this.node)
            .delay(delayTime)
            .call(() => {
                if (this._bAutoGame || this._bSpecialGame) {    //自动游戏时 
                    this.onStartRoll();
                } else {
                    this.upBtnInteractable(this.startBtn, true);
                }
            })
            .start()
    }

    showGetFreeTimes(times: any) {
        this.playEffect("freeget");
        let freeNode = this.node.getChildByName("freeNode");
        let aniNode = freeNode.getChildByName("mask");
        freeNode.active = true;
        this._bSpecialGame = true;
        let ani = aniNode.getChildByName("ani").getComponent(sp.Skeleton);
        ani.clearTracks();
        ani.setAnimation(0, "a1", false);
        let sstr = aniNode.getChildByName("s");
        sstr.getComponent(Label).string = times;
        // sstr.stopAllActions();
        Tween.stopAllByTarget(sstr)
        sstr.active = false;
        // aniNode.stopAllActions();
        Tween.stopAllByTarget(aniNode)
        tween(aniNode)
            .delay(0.4)
            .call(() => {
                sstr.active = true;
            })
            .delay(2)
            .call(() => {
                freeNode.active = false;
                this.delayStartNextRoll(0.5);
            })
            .start()
    }

    showJackpotWin() {
        this.playEffectByID(4);
        let winNode = this.node.getChildByName("freeWin");
        winNode.active = true;
        let node = winNode.getChildByName("mask");
        let scoreNode = node.getChildByName("score1");
        // scoreNode.stopAllActions();
        Tween.stopAllByTarget(scoreNode)
        scoreNode.active = false;
        this.freeLeftNode.active = this._nFreeCount > 0;
        let ani = node.getComponent(sp.Skeleton);
        ani.clearTracks();
        ani.setAnimation(0, "a1", false);
        this.isPlayingScoreAddAni = true;
        ani.setCompleteListener(() => {
            ani.setCompleteListener(() => { })
            ani.addAnimation(0, "a2", true);
            scoreNode.active = true;
            this.playFreeWinAddAni(scoreNode.getComponent(Label));
        })
    }

    hideJackpotWin() {
        this.playButtonEffect();
        let winNode = this.node.getChildByName("freeWin");
        // winNode.stopAllActions(); 
        Tween.stopAllByTarget(winNode)
        winNode.active = false;
        this.delayStartNextRoll(0.5);
    }

    onClickJackpotMask() {
        if (this.isPlayingScoreAddAni) {
            this.onClickSkipFreeWin();
        } else {
            this.hideJackpotWin();
        }
    }

    onClickSkipFreeWin() {
        this.playButtonEffect();
        let winNode = this.node.getChildByName("freeWin").getChildByName("mask");
        this.skipFreeWinAdd(winNode.getChildByName("score1").getComponent(Label));
    }

    onClickFreeWinStart() {
    }

    public upFreeWinLabel = null
    playFreeWinAddAni(sLabel: any) {
        let start = 0;
        let bet = this.gameConfig.nJetton[this.curBetIndex];
        let endScore = Number(GameTool.formatString2Score(this.needPlayinfScore));
        let add = (bet / 100 / this.MAX_LINE);
        this.upFreeWinLabel = () => {
            start += add;
            if (start >= endScore) {
                this.skipFreeWinAdd(sLabel);
            } else {
                sLabel.string = (start).toFixed(2);
            }
        }
        if (this.upFreeWinLabel) {
            this.unschedule(this.upFreeWinLabel);
        }
        this.schedule(this.upFreeWinLabel, 0.01);
    }

    skipFreeWinAdd(sLabel: any) {
        if (this.upFreeWinLabel) {
            this.unschedule(this.upFreeWinLabel);
        }
        this.isPlayingScoreAddAni = false;
        let score = this.needPlayinfScore;
        sLabel.string = GameTool.formatString2Score(score);
        if (!this._bAutoGame && !this._bSpecialGame)
            this.upBtnInteractable(this.startBtn, true);
        let node = this.node.getChildByName("freeWin");
        // node.stopAllActions();
        Tween.stopAllByTarget(node)
        tween(node)
            .delay(0.5)
            .call(() => {
                if (this._bAutoGame || this._bSpecialGame)
                    this.hideJackpotWin();
            })
            .start()
    }

    changeFreeWinBtn(bSkip: boolean) {
        let winNode = this.node.getChildByName("freeWin").getChildByName("mask");
        winNode.getChildByName("btn_start").active = !bSkip;
        winNode.getChildByName("btn_skip").active = bSkip;
    }

    changeBtnState(bEnd: boolean) {
        this.startBtn.active = !bEnd;
    }

    addOneRecord(info: any) {
        let item = instantiate(this.recordClone);
        item.getChildByName("time").getComponent(Label).string = GameTool.formatDate(new Date(info.nTime * 1000));
        item.getChildByName("bet").getComponent(Label).string = GameTool.formatString2Score(info.nBet);
        let win = info.nBet + info.nWinLost;
        item.getChildByName("win").getComponent(Label).string = GameTool.formatString2Score(win);
        item.active = true;
        item.parent = this.recordContent;
    }

    showRecordsPanel() {
        this.recordContent.removeAllChildren();
        for (let i = 0; i < this._gameRecords.length; ++i) {
            let info = this._gameRecords[i];
            let item = instantiate(this.recordClone);
            item.getChildByName("time").getComponent(Label).string = GameTool.formatDate(new Date(info.nTime * 1000));
            item.getChildByName("bet").getComponent(Label).string = GameTool.formatString2Score(info.nBet);
            let win = info.nBet + info.nWinLost;
            item.getChildByName("win").getComponent(Label).string = GameTool.formatString2Score(win);
            item.active = true;
            item.parent = this.recordContent;
        }
        this.recordPanel.active = true;
    }

    onClickQuick(event: any) {
        this.playButtonEffect();
        this._bAutoGame = event.target.getComponent(Toggle).isChecked;
        this._nAutoCount = -1;
    }

    public _menuLayer: Node = null;
    onClickMenu() {

        log("[onClickMenu]")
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

        // this.playButtonEffect();

        // UIHelper.loadRes('GamePrefabs/Public/GameMenu', Prefab, (prefab) => {
        //     if (!this._ruleNode) {
        //         this._ruleNode = instantiate(prefab);
        //         this._ruleNode.parent = this.node;
        //     }
        //     this._ruleNode.getComponent("GameMenu").show();
        //     this._ruleNode.getComponent("GameMenu").onBtnBangZhu = () => {
        //         this.showRule();
        //     }
        // })
    }

    onHideRule() {
        this.ruleNode.active = false;
    }

    showRule() {
        // Global.print("展示规则"); 
        // if(this._ruleNode) { 
        // this._ruleNode.active = false; 
        // } 
        // this.ruleNode.active = true; 
        if (this._menuLayer) {
            this._menuLayer.parent.active = false;
        }
        this.ruleNode.active = true;
    }

    getGameKind() {
        // return GameConstant.KIND_ID_FRUIT9X; 
    }

    onClickSet() {
        this.playButtonEffect();
        this.setPanel.active = true;
        this.changeAudioBtnState();
    }

    showCenterNormal() {
        if (this._bSpecialGame) return;
        this.node.getChildByName("RoomInfoNode").getChildByName("img_1").getChildByName("winNode").active = true;
        this.node.getChildByName("RoomInfoNode").getChildByName("img_1").getChildByName("winNode").getChildByName("score").getComponent(Label).string = GlobalUserItem.getCurrentTagStr()+":0"
    }

    onClickRule() {
        log("[onClickRule] todo")
        // this.playButtonEffect(); 
        // UIHelper.loadRes('resourcesPrefab/ruleNode', Prefab, (prefab)=>{ 
        // if (!this._ruleNode) { 
        // this._ruleNode = instantiate(prefab); 
        // this._ruleNode.parent = this.node; 
        // } 
        // this._ruleNode.getComponent("FruitRule").show(); 
        // }) 
    }

    playSoundByTimes(_times: any) {
        if (_times <= 0) return;
        log("[playSoundByTimes] winTimes:" + _times)
        let id = 1;
        if (_times > this.MAX_LINE * 120) {
            id = 15;
            this.winAniIdx = 3;
        } else if (_times > this.MAX_LINE * 100) {
            id = 14;
            this.winAniIdx = 3;
        } else if (_times > this.MAX_LINE * 80) {
            id = 13;
            this.winAniIdx = 3;
        } else if (_times > this.MAX_LINE * 64) {
            id = 12;
            this.winAniIdx = 3;
        } else if (_times > this.MAX_LINE * 48) {
            id = 11;
            this.winAniIdx = 3;
        } else if (_times > this.MAX_LINE * 32) {
            id = 10;
            this.winAniIdx = 3;
        } else if (_times > this.MAX_LINE * 20) {
            id = 9;
            this.winAniIdx = 3;
        } else if (_times > this.MAX_LINE * 12) {
            id = 8;
            this.winAniIdx = 3;
        } else if (_times > this.MAX_LINE * 8) {
            id = 5;
            this.winAniIdx = 2;
        } else if (_times > this.MAX_LINE * 4) {
            id = 4;
            this.winAniIdx = 1;
        } else if (_times > this.MAX_LINE * 2) {
            id = 3;
            this.winAniIdx = 0;
        } else if (_times > this.MAX_LINE) {
            id = 2;
            this.winAniIdx = -1;
        }
        this.playEffectByID(this.winAniIdx);
    }

    playEffectByID(id: any) {
        let audioC = this.audioArr[id]; 
        if(audioC) { 
            // this.playingEffectID = vv.audioMgr.playEffectByAudioClip(audioC); 
            AudioPlay.getInstance().playEffect1(audioC)
            this.playingEffectID = id
        } 
    }

    playButtonEffect() {
        this.playEffect("button"); 
    }

    // upPlayerScore(score: any) {
    //     // vv.globalUserInfo.setUserScore(score); 
    //     // this._lastScore = score
    //     // this.playerScore.string = GameTool.formatString2Score(Math.ceil(score*100)) + ""; 
    //     this.playerScore.string = Number(score).toFixed(2) + ""
    // }

    onBtnGetRank() {
        log("[onBtnGetRank] todo")
        // Global.showSubgameRank(this); 
    }

    playEffect(effName: any, needStop = false) {
        log("[playEffect] todo")
        // if(needStop) 
        // vv.audioMgr.stopAllEffects(); 
        // vv.audioMgr.playSFX(effName);  
        AudioPlay.getInstance().playEffect(`audio/${effName}`, false, FRUIT9X_BUNDLE_NAME);
    }

    showLowLackMoney(){
        log("[showLowLackMoney]")
        Fruit9xEventManager.instance.postMsg(FRUIT9X_EVENT_CONFIG.EVENT_GAME_SHOW_GET_MONEY)
    }

}