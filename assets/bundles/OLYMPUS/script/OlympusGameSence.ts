/**
* m_chair_id:
* m_chip_size:
* m_result_data:[
*  m_desk_data:[][]
*  m_item_id:[]
*  m_item_count:[]
*  m_item_times:[]
*  m_total_score:
*  bFree:
* ]
* m_all_score:
* m_free_count:
*/
import { _decorator, Node, Label, sp, AudioClip, Component, log, Toggle, Prefab, instantiate, tween, Tween, v3, Button, RichText, Sprite, UI, Game, math } from 'cc';
// import { GameBase } from "..\..\..\Lobby\scripts\Base\Game\GameBase";
// import { ProtocolGameServer } from '..\..\..\Lobby\scripts\Base\ProtocolGameServer';

import { CMD_O_ControlInfo,CMD_S_User_Rechange_Success, CMD_O_GameConfig, CMD_O_GameResult, CMD_O_JackpotReset, GameProtocol, OLYMPUS_BUNDLE_NAME, OLYMPUS_EVENT_CONFIG } from './OlympusGameConfig';
import { AudioPlay } from '../../../Script/External/AudioPlay';
import { OlympusSocketManager } from './manager/OlympusSocketManager';
import { GlobalUserItem } from '../../../Script/Model/GlobalUserItem';
import { GameMenu } from '../../Hall/prefabs/game/GameMenu';
import GameTool from '../../../Script/Game/GameTool';
import { OlympusRollPanel } from './OlympusRollPanel';
import { HeadSprite } from '../../../Script/External/HeadSprite';
import { OlympusEventManager } from './manager/OlympusEventManager';
import { MyEvent } from '../../../Script/Model/EventTargetManager';
import { PublicDefine } from '../../../Script/Model/PublicDefine';
import { ExternalFun } from '../../../Script/External/ExternalFun';
import { tagMobileUserInfoHead } from '../../../Script/Head/CMD_GameServer';
import { GameFrameEngine } from '../../../Script/Model/GameFrameEngine';
import SceneManager from '../../../Script/Model/SceneManager';
import { GlobalLanText } from 'db://assets/Script/Lan/GlobalLanText';

const { ccclass, menu, property } = _decorator;

const ShowNextJackpotTime = 10;
const IsOpenLocalTest = false;
let g_testIndex = 0;

@ccclass('OlympusGameSence')
// @menu('Game/Olympus/GameSence')
export class OlympusGameSence extends Component {
    @property(Node)
    public rollNode: Node = null;
    @property(Label)
    public playerScore: Label = null;
    @property(Node)
    public resultNode: Node = null;
    @property(Node)
    public betNode: Node = null;
    @property(Node)
    public startBtn: Node = null;
    @property(Node)
    public addBtn: Node = null;
    @property(Node)
    public delBtn: Node = null;
    @property(Node)
    public quickBtn: Node = null;
    @property(Node)
    public homeBtn: Node = null;
    @property(Node)
    public exitBtn: Node = null;
    @property(Node)
    public freeLeftNode: Node = null;
    @property(Node)
    public ruleNode: Node = null;
    @property(Label)
    public winScoreLabel: Label = null;
    @property([sp.SkeletonData])
    public winSpineData: Array<sp.SkeletonData> = [];
    @property([AudioClip])
    public audioArr: Array<AudioClip> = [];
    @property(sp.Skeleton)
    public jackpotAni: sp.Skeleton = null;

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

    private delayNextTime = 10;
    private delayShowJackpotSweepTime = 0;

    update(dt: any) {
        if (this.delayNextTime <= 0) {
            this.jumpNextJackpot();
        } else {
            this.delayNextTime -= dt;
        }
        if (this.delayShowJackpotSweepTime <= 0) {
            if (this.jackpotAni.node.active) {
                this.jackpotAni.clearTracks();
                this.jackpotAni.setAnimation(0, 'a1', false);
            }

            this.delayShowJackpotSweepTime = 10;
        } else {
            this.delayShowJackpotSweepTime -= dt;
        }
    }

    public rollPanel: OlympusRollPanel = null
    public gameConfig: CMD_O_GameConfig = new CMD_O_GameConfig();
    public bets = []
    public LG_PATH_SC = "OLYMPUS/";
    public jackpotScore = -1;
    public jackpotNumPositionY = [];
    public jackpotRecord = [];

    onLoad() {
        // test
        if(IsOpenLocalTest){
            this.test()
        }
        this._currentScore = GlobalUserItem.lUserScore
        this._lastScore = GlobalUserItem.lUserScore;


        this.rollPanel = this.rollNode.getComponent(OlympusRollPanel);
        // this.bets = []; 
        this.addNormalButtonListener();
        this.LG_PATH_SC = "OLYMPUS/";
        this.jackpotScore = -1;
        this.jackpotNumPositionY = [
            { y1: -208, y2: 298 },//0 
            { y1: -163, y2: 354 },//1 
            { y1: -118, y2: 409 },//2 
            { y1: -73, y2: 464 },//3 
            { y1: -28, y2: 519 },//4 
            { y1: -434, y2: 16 },//5 
            { y1: -388, y2: 62 },//6 
            { y1: -344, y2: 107 },//7 
            { y1: -298, y2: 152 },//8 
            { y1: -253, y2: 197 },//9 
        ];
        let des = [0, 0, 0];
        let k = des.length - 1;
        for (let i = 8; i >= 0; --i, --k) {
            let ln = this.jackpotNums[i];
            if (ln) {
                if (k >= 0) {
                    ln.active = true;
                    let info = this.jackpotNumPositionY[des[k]];
                    ln.position = v3(ln.position.x, info.y1);
                } else {
                    ln.active = false;
                }
            }
        }
        this.jackpotRecord = [];
        this.rightJackpotNode.active = false;
        this.delayShowJackpotSweepTime = 2;
        // this.homeBtn.active = true
        // this.exitBtn.active = false
    }

    public _lastScore = 0;
    public allWinScore = 0;
    public _gameEnd = true;
    public nowShowIdx = 0;
    public _showControl = true;

    start() {
        // this.node.parent = director.getScene().getChildByName("Canvas"); 
        // this.node.setPosition(0,0); 
        // todo
        // let player = this.getSelfPlayer(); 
        // if(player) 
        // this._lastScore = player.getUserScore(); 
        this.regEvent()

        this.upPlayerScore(this._lastScore);
        this.allWinScore = 0;
        // vv.audioMgr.playBGM("bgm"); 
        AudioPlay.getInstance().playMusic("audio/bgm", OLYMPUS_BUNDLE_NAME)
        this._gameEnd = true;
        this.nowShowIdx = 0;
        this.delayNextTime = ShowNextJackpotTime;
        this.jackpotRecord = [];
        // todo send msg
        // this.getJackpotRecord(); 
        OlympusSocketManager.instance.sendJackpotRecord();
        this._showControl = true;
    }

    regEvent() {
        OlympusEventManager.instance.registerMsg(OLYMPUS_EVENT_CONFIG.EVENT_REBACK_LOTTERY, this.onResultCb, this)
        OlympusEventManager.instance.registerMsg(OLYMPUS_EVENT_CONFIG.EVENT_JACKPOT_RESET, this.onJackPotResetCb, this)
        OlympusEventManager.instance.registerMsg(OLYMPUS_EVENT_CONFIG.EVENT_SEND_CONTROL_INFO, this.onControlInfoCb, this)
        OlympusEventManager.instance.registerMsg(OLYMPUS_EVENT_CONFIG.EVENT_UPDATE_SCORE, this.onUpdatePlayerScoreCb, this)
        OlympusEventManager.instance.registerMsg(OLYMPUS_EVENT_CONFIG.EVENT_GAME_SCENE_CONFIG, this.onGameSceneConfig, this)
        OlympusEventManager.instance.registerMsg(OLYMPUS_EVENT_CONFIG.RECHARGE_SUCCESS, this.RechangeSuccessCB, this)
    }

    RechangeSuccessCB(event:MyEvent){
        let ret:CMD_S_User_Rechange_Success = event.detail as CMD_S_User_Rechange_Success;
        log("老虎 收到充值成功 消息")
        this._currentScore = ret.lScore
        this.upPlayerScore(this._currentScore);
    }
    onResultCb(event: MyEvent) {
        let ret: CMD_O_GameResult = event.detail;
        log("[tangligen] onResultCb", ret);
        this.onRollEndInfo(ret);
    }

    onJackPotResetCb(event: MyEvent) {
        let ret: CMD_O_JackpotReset = event.detail;
        log("[onJackPotResetCb] ret", ret)
        this.updateJackpot(ret)
    }

    onControlInfoCb(event: MyEvent) {
        let ret: CMD_O_ControlInfo = event.detail;

        this.onSubSendControlInfo(ret)
    }
    onUpdatePlayerScoreCb(event:MyEvent){
        let ret:tagMobileUserInfoHead = event.detail
        log("[onUpdatePlayerScoreCb] ret.lScore", ret.lScore)
        // let sStr = (ret.lScore).toFixed(2)
        this.upPlayerInfo((ret.lScore).toFixed(2))
    }

    onGameSceneConfig(event:MyEvent){
        let ret:CMD_O_GameConfig = event.detail as CMD_O_GameConfig;
        log("[onGameSceneConfig] ret", ret)

        this.gameConfig = ret;
        this.bets = this.gameConfig.nJetton; 
        this.curBetIndex = 0; 
        this.refrushBet(); 
        this.updateJackpot(this.gameConfig); 
        this.rollPanel.forceStop(); 
    }

    public _currentScore = 0;
    public curBetIndex = 0;
    public leftFreeCount = 0;
    test() {
        // ScenceManager.Instance().setGameComponent(this); 
        this.gameConfig.nJetton = [50, 100, 500, 5000]
        this.bets = [50, 100, 500, 5000]
        this._currentScore = GlobalUserItem.lUserScore
        this._lastScore = GlobalUserItem.lUserScore;
        this.curBetIndex = 0;
        this.leftFreeCount = 0;
        // vv.needFree = false; 
    }

    addNormalButtonListener() {
        this.startBtn.on(Node.EventType.TOUCH_END, this.onClickStart, this)
        this.quickBtn.on(Node.EventType.TOUCH_END, this.onClickQuick, this)
        this.homeBtn.on(Node.EventType.TOUCH_END, this.onClickMenu, this)
        this.addBtn.on(Node.EventType.TOUCH_END, this.onClickAdd, this)
        this.delBtn.on(Node.EventType.TOUCH_END, this.onClickDel, this)

    }

    testResult() {
        let data: CMD_O_GameResult = new CMD_O_GameResult();

        let data1 = {
            "m_chair_id": 0,
            "m_chip_size": 60,
            "m_result_data": [
                {
                    "m_desk_data": [
                        2,
                        3,
                        1,
                        7,
                        2,
                        1,
                        8,
                        5,
                        0,
                        2,
                        1,
                        2,
                        0,
                        7,
                        2,
                        4,
                        3,
                        1,
                        0,
                        0,
                        2,
                        1,
                        0,
                        2,
                        3,
                        1,
                        1,
                        5,
                        0,
                        1
                    ],
                    "m_item_id": [
                        1,
                        0,
                        0,
                        0,
                        0
                    ],
                    "m_item_count": [
                        8,
                        0,
                        0,
                        0,
                        0
                    ],
                    "m_item_times": [
                        40,
                        0,
                        0,
                        0,
                        0
                    ],
                    "m_deposit_lotttery": 0,
                    "m_win_score": 24
                },
                {
                    "m_desk_data": [
                        2,
                        3,
                        9,
                        7,
                        2,
                        3,
                        8,
                        5,
                        0,
                        2,
                        0,
                        2,
                        0,
                        7,
                        2,
                        4,
                        3,
                        9,
                        0,
                        0,
                        2,
                        2,
                        0,
                        2,
                        3,
                        11,
                        3,
                        5,
                        0,
                        0
                    ],
                    "m_item_id": [
                        0,
                        2,
                        0,
                        0,
                        0
                    ],
                    "m_item_count": [
                        8,
                        8,
                        0,
                        0,
                        0
                    ],
                    "m_item_times": [
                        25,
                        50,
                        0,
                        0,
                        0
                    ],
                    "m_deposit_lotttery": 0,
                    "m_win_score": 45
                },
                {
                    "m_desk_data": [
                        0,
                        3,
                        9,
                        7,
                        3,
                        3,
                        8,
                        5,
                        2,
                        4,
                        3,
                        0,
                        4,
                        7,
                        0,
                        4,
                        3,
                        9,
                        1,
                        0,
                        6,
                        2,
                        7,
                        5,
                        3,
                        11,
                        3,
                        5,
                        0,
                        4
                    ],
                    "m_item_id": [
                        0,
                        0,
                        0,
                        0,
                        0
                    ],
                    "m_item_count": [
                        0,
                        0,
                        0,
                        0,
                        0
                    ],
                    "m_item_times": [
                        0,
                        0,
                        0,
                        0,
                        0
                    ],
                    "m_deposit_lotttery": 0,
                    "m_win_score": 0
                },
                {
                    "m_desk_data": [
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0
                    ],
                    "m_item_id": [
                        0,
                        0,
                        0,
                        0,
                        0
                    ],
                    "m_item_count": [
                        0,
                        0,
                        0,
                        0,
                        0
                    ],
                    "m_item_times": [
                        0,
                        0,
                        0,
                        0,
                        0
                    ],
                    "m_deposit_lotttery": 0,
                    "m_win_score": 0
                },
                {
                    "m_desk_data": [
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0
                    ],
                    "m_item_id": [
                        0,
                        0,
                        0,
                        0,
                        0
                    ],
                    "m_item_count": [
                        0,
                        0,
                        0,
                        0,
                        0
                    ],
                    "m_item_times": [
                        0,
                        0,
                        0,
                        0,
                        0
                    ],
                    "m_deposit_lotttery": 0,
                    "m_win_score": 0
                },
                {
                    "m_desk_data": [
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0
                    ],
                    "m_item_id": [
                        0,
                        0,
                        0,
                        0,
                        0
                    ],
                    "m_item_count": [
                        0,
                        0,
                        0,
                        0,
                        0
                    ],
                    "m_item_times": [
                        0,
                        0,
                        0,
                        0,
                        0
                    ],
                    "m_deposit_lotttery": 0,
                    "m_win_score": 0
                },
                {
                    "m_desk_data": [
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0
                    ],
                    "m_item_id": [
                        0,
                        0,
                        0,
                        0,
                        0
                    ],
                    "m_item_count": [
                        0,
                        0,
                        0,
                        0,
                        0
                    ],
                    "m_item_times": [
                        0,
                        0,
                        0,
                        0,
                        0
                    ],
                    "m_deposit_lotttery": 0,
                    "m_win_score": 0
                },
                {
                    "m_desk_data": [
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0
                    ],
                    "m_item_id": [
                        0,
                        0,
                        0,
                        0,
                        0
                    ],
                    "m_item_count": [
                        0,
                        0,
                        0,
                        0,
                        0
                    ],
                    "m_item_times": [
                        0,
                        0,
                        0,
                        0,
                        0
                    ],
                    "m_deposit_lotttery": 0,
                    "m_win_score": 0
                },
                {
                    "m_desk_data": [
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0
                    ],
                    "m_item_id": [
                        0,
                        0,
                        0,
                        0,
                        0
                    ],
                    "m_item_count": [
                        0,
                        0,
                        0,
                        0,
                        0
                    ],
                    "m_item_times": [
                        0,
                        0,
                        0,
                        0,
                        0
                    ],
                    "m_deposit_lotttery": 0,
                    "m_win_score": 0
                },
                {
                    "m_desk_data": [
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0,
                        0
                    ],
                    "m_item_id": [
                        0,
                        0,
                        0,
                        0,
                        0
                    ],
                    "m_item_count": [
                        0,
                        0,
                        0,
                        0,
                        0
                    ],
                    "m_item_times": [
                        0,
                        0,
                        0,
                        0,
                        0
                    ],
                    "m_deposit_lotttery": 0,
                    "m_win_score": 0
                }
            ],
            "m_lottery_size": 69,
            "m_deposit_lotttery": 0,
            "m_free_count": 0,
            "m_add_multi": [
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0,
                0
            ],
            "lCurScore": 15031736
        }

        let data2 = {"m_chair_id":0,"m_chip_size":60,"m_result_data":[{"m_desk_data":[3,0,3,5,1,1,2,1,3,7,0,2,1,0,1,5,0,1,6,2,3,0,1,6,1,8,5,0,0,3],"m_item_id":[1,0,0,0,0],"m_item_count":[8,0,0,0,0],"m_item_times":[40,0,0,0,0],"m_deposit_lotttery":0,"m_win_score":24},{"m_desk_data":[3,0,3,5,0,5,2,4,3,7,0,2,2,0,3,5,0,5,6,2,3,0,2,6,1,8,5,0,0,3],"m_item_id":[0,0,0,0,0],"m_item_count":[8,0,0,0,0],"m_item_times":[25,0,0,0,0],"m_deposit_lotttery":0,"m_win_score":15},{"m_desk_data":[3,2,3,5,3,5,2,4,3,7,2,2,2,4,3,5,4,5,6,2,3,7,2,6,1,8,5,5,3,3],"m_item_id":[3,0,0,0,0],"m_item_count":[8,0,0,0,0],"m_item_times":[80,0,0,0,0],"m_deposit_lotttery":0,"m_win_score":48},{"m_desk_data":[9,2,0,5,0,5,2,4,4,7,2,2,2,4,3,5,4,5,6,2,0,7,2,6,1,8,5,5,3,3],"m_item_id":[0,0,0,0,0],"m_item_count":[0,0,0,0,0],"m_item_times":[0,0,0,0,0],"m_deposit_lotttery":0,"m_win_score":0},{"m_desk_data":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"m_item_id":[0,0,0,0,0],"m_item_count":[0,0,0,0,0],"m_item_times":[0,0,0,0,0],"m_deposit_lotttery":0,"m_win_score":0},{"m_desk_data":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"m_item_id":[0,0,0,0,0],"m_item_count":[0,0,0,0,0],"m_item_times":[0,0,0,0,0],"m_deposit_lotttery":0,"m_win_score":0},{"m_desk_data":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"m_item_id":[0,0,0,0,0],"m_item_count":[0,0,0,0,0],"m_item_times":[0,0,0,0,0],"m_deposit_lotttery":0,"m_win_score":0},{"m_desk_data":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"m_item_id":[0,0,0,0,0],"m_item_count":[0,0,0,0,0],"m_item_times":[0,0,0,0,0],"m_deposit_lotttery":0,"m_win_score":0},{"m_desk_data":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"m_item_id":[0,0,0,0,0],"m_item_count":[0,0,0,0,0],"m_item_times":[0,0,0,0,0],"m_deposit_lotttery":0,"m_win_score":0},{"m_desk_data":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"m_item_id":[0,0,0,0,0],"m_item_count":[0,0,0,0,0],"m_item_times":[0,0,0,0,0],"m_deposit_lotttery":0,"m_win_score":0}],"m_lottery_size":87,"m_deposit_lotttery":0,"m_free_count":0,"m_add_multi":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"lCurScore":6523.749999999999}
        let data3 = {"m_chair_id":0,"m_chip_size":60,"m_result_data":[{"m_desk_data":[1,0,0,0,0,4,9,0,1,8,1,2,3,6,1,0,2,10,5,4,1,0,1,4,5,0,3,1,3,5],"m_item_id":[0,0,0,0,0],"m_item_count":[8,0,0,0,0],"m_item_times":[25,0,0,0,0],"m_deposit_lotttery":0,"m_win_score":15},{"m_desk_data":[1,3,2,4,1,4,9,5,1,8,1,2,3,6,1,1,2,10,5,4,1,2,1,4,5,0,3,1,3,5],"m_item_id":[1,0,0,0,0],"m_item_count":[9,0,0,0,0],"m_item_times":[40,0,0,0,0],"m_deposit_lotttery":0,"m_win_score":24},{"m_desk_data":[2,3,2,4,0,4,9,5,0,8,2,2,3,6,4,4,2,10,5,4,0,2,0,4,5,0,3,0,3,5],"m_item_id":[0,0,0,0,0],"m_item_count":[0,0,0,0,0],"m_item_times":[0,0,0,0,0],"m_deposit_lotttery":0,"m_win_score":0},{"m_desk_data":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"m_item_id":[0,0,0,0,0],"m_item_count":[0,0,0,0,0],"m_item_times":[0,0,0,0,0],"m_deposit_lotttery":0,"m_win_score":0},{"m_desk_data":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"m_item_id":[0,0,0,0,0],"m_item_count":[0,0,0,0,0],"m_item_times":[0,0,0,0,0],"m_deposit_lotttery":0,"m_win_score":0},{"m_desk_data":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"m_item_id":[0,0,0,0,0],"m_item_count":[0,0,0,0,0],"m_item_times":[0,0,0,0,0],"m_deposit_lotttery":0,"m_win_score":0},{"m_desk_data":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"m_item_id":[0,0,0,0,0],"m_item_count":[0,0,0,0,0],"m_item_times":[0,0,0,0,0],"m_deposit_lotttery":0,"m_win_score":0},{"m_desk_data":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"m_item_id":[0,0,0,0,0],"m_item_count":[0,0,0,0,0],"m_item_times":[0,0,0,0,0],"m_deposit_lotttery":0,"m_win_score":0},{"m_desk_data":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"m_item_id":[0,0,0,0,0],"m_item_count":[0,0,0,0,0],"m_item_times":[0,0,0,0,0],"m_deposit_lotttery":0,"m_win_score":0},{"m_desk_data":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"m_item_id":[0,0,0,0,0],"m_item_count":[0,0,0,0,0],"m_item_times":[0,0,0,0,0],"m_deposit_lotttery":0,"m_win_score":0}],"m_lottery_size":234,"m_deposit_lotttery":0,"m_free_count":0,"m_add_multi":[6,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"lCurScore":5691.1}
        let data4 = {"m_chair_id":0,"m_chip_size":60,"m_result_data":[{"m_desk_data":[0,5,5,2,0,0,1,4,3,4,0,0,0,2,6,2,6,0,1,4,10,2,1,4,4,0,1,5,2,2],"m_item_id":[0,0,0,0,0],"m_item_count":[8,0,0,0,0],"m_item_times":[25,0,0,0,0],"m_deposit_lotttery":0,"m_win_score":15},{"m_desk_data":[0,5,5,2,2,2,1,4,3,4,1,6,2,2,6,2,6,0,1,4,10,2,1,4,4,3,1,5,2,2],"m_item_id":[2,0,0,0,0],"m_item_count":[9,0,0,0,0],"m_item_times":[50,0,0,0,0],"m_deposit_lotttery":0,"m_win_score":30},{"m_desk_data":[0,5,5,0,6,2,1,4,3,4,1,6,2,0,6,0,6,0,1,4,10,3,1,4,4,3,1,5,3,0],"m_item_id":[0,0,0,0,0],"m_item_count":[0,0,0,0,0],"m_item_times":[0,0,0,0,0],"m_deposit_lotttery":0,"m_win_score":0},{"m_desk_data":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"m_item_id":[0,0,0,0,0],"m_item_count":[0,0,0,0,0],"m_item_times":[0,0,0,0,0],"m_deposit_lotttery":0,"m_win_score":0},{"m_desk_data":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"m_item_id":[0,0,0,0,0],"m_item_count":[0,0,0,0,0],"m_item_times":[0,0,0,0,0],"m_deposit_lotttery":0,"m_win_score":0},{"m_desk_data":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"m_item_id":[0,0,0,0,0],"m_item_count":[0,0,0,0,0],"m_item_times":[0,0,0,0,0],"m_deposit_lotttery":0,"m_win_score":0},{"m_desk_data":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"m_item_id":[0,0,0,0,0],"m_item_count":[0,0,0,0,0],"m_item_times":[0,0,0,0,0],"m_deposit_lotttery":0,"m_win_score":0},{"m_desk_data":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"m_item_id":[0,0,0,0,0],"m_item_count":[0,0,0,0,0],"m_item_times":[0,0,0,0,0],"m_deposit_lotttery":0,"m_win_score":0},{"m_desk_data":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"m_item_id":[0,0,0,0,0],"m_item_count":[0,0,0,0,0],"m_item_times":[0,0,0,0,0],"m_deposit_lotttery":0,"m_win_score":0},{"m_desk_data":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"m_item_id":[0,0,0,0,0],"m_item_count":[0,0,0,0,0],"m_item_times":[0,0,0,0,0],"m_deposit_lotttery":0,"m_win_score":0}],"m_lottery_size":90,"m_deposit_lotttery":0,"m_free_count":0,"m_add_multi":[2,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"lCurScore":5719.6}
        let data5 = {"m_chair_id":0,"m_chip_size":60,"m_result_data":[{"m_desk_data":[3,0,1,1,4,0,3,2,1,1,2,4,2,3,0,1,0,0,0,8,0,3,0,9,0,2,1,0,0,0],"m_item_id":[0,0,0,0,0],"m_item_count":[12,0,0,0,0],"m_item_times":[75,0,0,0,0],"m_deposit_lotttery":0,"m_win_score":45},{"m_desk_data":[3,3,1,1,4,0,3,2,1,1,2,4,2,3,3,1,0,0,4,8,1,3,6,9,9,2,1,7,1,0],"m_item_id":[1,0,0,0,0],"m_item_count":[8,0,0,0,0],"m_item_times":[40,0,0,0,0],"m_deposit_lotttery":0,"m_win_score":24},{"m_desk_data":[3,3,1,6,4,0,3,2,4,3,2,4,2,3,3,4,0,0,4,8,1,3,6,9,9,2,1,7,4,0],"m_item_id":[0,0,0,0,0],"m_item_count":[0,0,0,0,0],"m_item_times":[0,0,0,0,0],"m_deposit_lotttery":0,"m_win_score":0},{"m_desk_data":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"m_item_id":[0,0,0,0,0],"m_item_count":[0,0,0,0,0],"m_item_times":[0,0,0,0,0],"m_deposit_lotttery":0,"m_win_score":0},{"m_desk_data":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"m_item_id":[0,0,0,0,0],"m_item_count":[0,0,0,0,0],"m_item_times":[0,0,0,0,0],"m_deposit_lotttery":0,"m_win_score":0},{"m_desk_data":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"m_item_id":[0,0,0,0,0],"m_item_count":[0,0,0,0,0],"m_item_times":[0,0,0,0,0],"m_deposit_lotttery":0,"m_win_score":0},{"m_desk_data":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"m_item_id":[0,0,0,0,0],"m_item_count":[0,0,0,0,0],"m_item_times":[0,0,0,0,0],"m_deposit_lotttery":0,"m_win_score":0},{"m_desk_data":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"m_item_id":[0,0,0,0,0],"m_item_count":[0,0,0,0,0],"m_item_times":[0,0,0,0,0],"m_deposit_lotttery":0,"m_win_score":0},{"m_desk_data":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"m_item_id":[0,0,0,0,0],"m_item_count":[0,0,0,0,0],"m_item_times":[0,0,0,0,0],"m_deposit_lotttery":0,"m_win_score":0},{"m_desk_data":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"m_item_id":[0,0,0,0,0],"m_item_count":[0,0,0,0,0],"m_item_times":[0,0,0,0,0],"m_deposit_lotttery":0,"m_win_score":0}],"m_lottery_size":69,"m_deposit_lotttery":0,"m_free_count":0,"m_add_multi":[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"lCurScore":5728.150000000001}
        data = data2 as CMD_O_GameResult;
        if(g_testIndex == 0){
            data = data3 as CMD_O_GameResult;
            
        }else if (g_testIndex == 1) {
            data = data4 as CMD_O_GameResult;
        }else if(g_testIndex == 2){
            data = data5 as CMD_O_GameResult;

        }

        g_testIndex ++;
        setTimeout(() => {
            this.onRollEndInfo(data);
        }, 300);
    }

    getRandomValue(i: any) {
        let ddd = Math.floor(Math.random() * 100);
        return ddd % 10;
    }

    onClickCloseControlInfo() {
        this._showControl = false;
        this.node.getChildByName("ControlInfo").active = false;
    }

    public _controlInfo: CMD_O_ControlInfo = new CMD_O_ControlInfo();
    onSubSendControlInfo(data: CMD_O_ControlInfo) {
        if (PublicDefine.MAIN_URL_IS_TEST && this._showControl) {
            log("[onSubSendControlInfo] data", data);
            this.node.getChildByName("ControlInfo").active = true;
            this._controlInfo = data;
            this.showControlInfo();
        }
    }

    showControlInfo() {
        // const infoNode = this.node.getChildByName("ControlInfo").getChildByName("info");
        // if (!infoNode.active) return;
        // let data = this._controlInfo;
        // let txt = `<b>`
        //     + `<color=#ffffff>房间杀率：${(data.RoomSha / 100.00).toFixed(2)}%</c> `
        //     + `<color=#ffffff>触发系统赢：${(data.RoomWin / 100.00).toFixed(2)}%</c> `
        //     + `<color=#ffffff>触发系统输：${(data.RoomLost / 100.00).toFixed(2)}%</c>\n`
        //     + (
        //         (!!data.IsDanKong) ? (
        //             `<color=#ffffff>单控有</c>  `
        //             + `<color=#ffffff>单控玩家${(data.DanType == 1) ? "输" : ((data.DanType == 2) ? "赢" : "无")}</c> `
        //             + `<color=#ffffff>随到${data.RoomSuiRate}%</c> `
        //             + `<color=#ffffff>玩家: ${data.szNickName}</c> `
        //             + `<color=#ffffff>门槛: ${data.DanMinBet}</c>`
        //         ) : (
        //             (!!data.QunState) ? (
        //                 `<color=#ffffff>群控${(data.RoomResult == 1) ? "系统赢" : ((data.RoomResult == 2) ? "系统输" : "无控制")}</c>`
        //                 + `<color=#ffffff>随到概率${(data.RoomSuiRate / 100.00).toFixed(2)}%</c>\t`
        //             ) : (
        //                 `<color=#ffffff>单控无, 群控无</c>`
        //             )
        //         )
        //     )
        //     + `<color=#ffffff>  控制值${data.cbControlValue}</c>`
        // infoNode.getChildByName("label").getComponent(RichText).string = txt;
    }

    onEventSceneMessage(gameStatus: any, lookonUser: any, data: any) {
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
        // this.updateJackpot(this.gameConfig); 
        // this.rollPanel.forceStop(); 
    }

    onEventGameMessage(data: any) {
        // console.log("[tangligen] onEventGameMessage"); 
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
        return Number(str).toFixed(0);
    }

    updateJackpot(data: any) {
        // data.lJackPot = GameTool.getMul100(data.lJackPot);
        log("JACKPOT:" + JSON.stringify(data));
        if ((this.jackpotScore == -1) || (this.jackpotScore > data.lJackPot)) {
            let des = this.getNeedShowValue(data.lJackPot).split('');
            let k = des.length - 1;
            for (let i = 8; i >= 0; --i, --k) {
                let ln = this.jackpotNums[i];
                if (ln) {
                    if (k >= 0) {
                        ln.active = true;
                        let info = this.jackpotNumPositionY[des[k]];
                        // ln.position.y = info.y1;
                        ln.position = v3(ln.position.x, info.y1)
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
        // tween(node).stop()
        Tween.stopAllByTarget(node)
        tween(node)
            // .to(times, { y: dy })
            .to(times, { position: v3(node.position.x, dy) })
            .call(() => {
                // node.y = dYs.y1;
                node.position = v3(node.position.x, dYs.y1)
            })
            .start()
    }

    showDebugRewardInfo() {
        let count = this.gameEndData.m_line_count;
        let lineid = this.gameEndData.m_line_id;
        let str = "中奖信息：" + count + "条线[";
        for (let i = 0; i < count; ++i) {
            str += (lineid[i] + 1) + ',';
        }
        str += ']';
        str += this.gameEndData.m_kongming == 1 ? "\n中免费次数" : "";
        // const infoNode = find("ControlInfo/info", this.node);
        const infoNode = this.node.getChildByName("ControlInfo").getChildByName("info")
        infoNode.getChildByName("reward").getComponent(RichText).string = str;
    }

    // todo get data from server
    onEventGameRecord(data: any) {
        // let dd = AnalyzeXieYi.analyze_Record(data); 
        // this._gameRecords.push(dd); 
        // this.addOneRecord(dd); 
    }

    onEventJackpotRecord(data: any) {
        // let dd = AnalyzeXieYi.analyze_JackpotRecord(data); 
        // todo test
        let dd = ""
        this.jackpotRecord.push(dd);
        log("[onEventJackpotRecord] dd", dd)
        if (this.jackpotRecord.length == 1) {
            this.showWithNowIdx();
        }
    }

    onSocketHorseMessage(data: any) {
        // this._super(data); 
        // this.rightJackpotPanel.active = false; 
        // this.jackpotRecord.splice(0); 
        // this.nowShowIdx = 0; 
        // this.getJackpotRecord(); 
    }

    updateMarqueue(dt: any) {
        // if(this.delayMarqueueTime > 0) { 
        // this.delayMarqueueTime -= dt; 
        // let noticeNode = this.node.getChildByName("notice1"); 
        // let noticeLabel = noticeNode.getChildByName("Mask").getChildByName("label_notice"); 
        // noticeLabel.x -= dt*100; 
        // if(noticeLabel.x + noticeLabel.width < -300) { 
        // noticeNode.active = false; 
        // } 
        // }else{ 
        // if(this.marqueueArr.length <= 0) { 
        // this.node.getChildByName("notice1").active = false; 
        // return; 
        // } 
        // this.showNextMar(); 
        // } 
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
        this.rightJackpotPlayer1.position = v3(this.rightJackpotPlayer1.position.x, 0)
        this.rightJackpotPlayer2.position = v3(this.rightJackpotPlayer2.position.x, -60)
        // this.rightJackpotPlayer2.y = -60;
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
        tween(node1).stop()
        tween(node2).stop()
        tween(node1)
            .to(1, { position: v3(node1.position.x, 60) })
            .call(() => {
                // node1.y = -60;
                node1.position = v3(node1.position.x, -60);
            })
            .start()
        tween(node2)
            .to(1, { position: v3(0) })
            .start()
        this.delayNextTime = ShowNextJackpotTime;
    }

    setItemInfos(node: any, info: any) {
        if (!node || !info) {
            return;
        }
        log("[setItemInfos] info", info)
        node.active = true;
        // node.getChildByName("head").getChildByName("spr").getComponent(Sprite).spriteFrame = vv.globalUserInfo.getHeadSpriteFrameByFaceID(info.cbFaceID);
        let uItem = {
            dwUserID: 0, dwCustomID: 0, wFaceID: info.cbFaceID
        }
        HeadSprite.showHeadImg(node.getChildByName("head").getChildByName("spr"), uItem)
        node.getChildByName("name").getComponent(Label).string = info.szNickName;
        node.getChildByName("score").getComponent(Label).string = GlobalUserItem.getCurrentTagStr() + GameTool.formatString2Score(info.lLotteryMoney);
    }

    onClickShowJackpotUser() {
        this.rightJackpotPanel.active = true;
        this.rightJackpotPanel.getChildByName("mark").active = true;
        for (let i = 0; i < 10; ++i) {
            let item = null;
            if (i >= this.rightJackPotContent.children.length) {
                item = instantiate(this.rightJackPotClone);
                item.parent = this.rightJackPotContent;
            } else {
                item = this.rightJackPotContent.children[i];
            }
            if (item) {
                let info = this.jackpotRecord[i];
                if (info) {
                    this.setItemInfos(item, info);
                } else {
                    item.active = false;
                }
            }
        }
        // this.rightJackPotShowNode.stopAllActions();
        tween(this.rightJackPotShowNode).stop();
        this.rightJackPotShowNode.scale = v3(this.rightJackPotShowNode.scale.x, 0, this.rightJackPotShowNode.scale.z);
        tween(this.rightJackPotShowNode)
            .to(0.07, { scale: v3(this.rightJackPotShowNode.scale.x, 1, this.rightJackPotShowNode.scale.z) })
            .start()
    }

    onClickHideJackpotUser() {
        this.rightJackpotPanel.getChildByName("mark").active = false;
        // this.rightJackPotShowNode.stopAllActions();
        tween(this.rightJackPotShowNode).stop()
        // this.rightJackPotShowNode.scaleY = 1;
        this.rightJackPotShowNode.scale = v3(1, 1, 1)
        tween(this.rightJackPotShowNode)
            .to(0.07, { scale: v3(1, 0, 1) })
            .call(() => {
                this.rightJackpotPanel.active = false;
            })
            .start()
    }

    // 起立 todo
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

    onRollEndInfo(data: CMD_O_GameResult) {
        console.log("[tangligen] onRollEndInfo", JSON.stringify(data));
        this.gameEndData = data;
        this.rollPanel.setRollDatas(data);
        // this.rollPanel.openPrizes(false);
        this.showDebugRewardInfo();
    }

    makeXieYi(m: any, s: any, data: any) {
        // if(m == ProtocolGameServer.MDM_GF_FRAME) { 
        // return //new DataView(arrayBuffer) 
        // } 
        // return MakeXieYi.makeRoll(data); 
    }

    onSendRoll() {
        if(IsOpenLocalTest){
            this.testResult()
            return
        }
        
        // let t = {}; 
        // t.nJetton = this.gameConfig.nJetton[this.curBetIndex]; 
        // console.log("[tangligen] onSendRoll") 
        // this.SendGameSocketData(GameProtocol.SUB_C_LOTTERY, t); 
        OlympusSocketManager.instance.sendRoll(this.gameConfig.nJetton[this.curBetIndex]);
    }

    // public _bSpecialGame = false;
    upLeftCount() {
        // this.freeLeftNode.active = this._bSpecialGame;
        // if (this._bSpecialGame) {
        //     this.freeLeftNode.getChildByName("left").getComponent(Label).string = this._nFreeCount + '/' + this._nFreeTotal;
        // }
    }

    upFreeCount() {
        // let funcNode = this.node.getChildByName("FuncBtnNode"); 
        // let left = funcNode.getChildByName("btn_left"); 
        // left.active = this._nFreeCount > 0; 
        // left.getChildByName("left").getComponent(Label).string = (this._nFreeCount-1) + '/' + this._nFreeTotal; 
    }

    judgeCannotRollGame() {
        if (!this.bets || !this.gameConfig || !this.gameConfig.nJetton || this.curBetIndex == null) {
            return false;
        }
        if (this._nFreeCount > 0) {
            return true;
        }
        let currentBet = GameTool.formatString2Score((this.bets[this.curBetIndex]))
        log("[judgeCannotRollGame] this._lastScore", this._lastScore)
        log("[judgeCannotRollGame] parseFloat(this.bets[this.curBetIndex]", currentBet)

        if (this._lastScore < parseFloat(currentBet)) {
            // this.showLowLackMoney();
            log("[judgeCannotRollGame] jump shop")
            this.quickBtn.getComponent(Toggle).isChecked = false
            this._bAutoGame = false;
            this.upBtnInteractable(this.startBtn, true)
            OlympusEventManager.instance.postMsg("OLYMPUS_SHOW_SHOP")
            this.upBetAddOrDelState()
            return false;
        }
        
        this._currentScore = parseFloat((this._lastScore - parseFloat(currentBet)).toFixed(2));
        this.upPlayerScore(this._currentScore);
        return true;
    }

    public _gameState = 0;
    onStartRoll() {
        console.log("[tangligen] onStartRoll");
        // this.node.stopAllActions(); 
        tween(this.node).stop()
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
        this.onSendRoll();
        this.showCenterNormal();
        this.onGameStart();
        this.rollPanel.startRollActions();
        this.playEffect('shuax');
    }

    resetGameView() {
        this.hideResultPanel();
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

    public _bFreeState = 0;
    showGameEnd() {
        this._gameEnd = true;
        this.changeGameState(2);
        log('showGameEnd')
        if (this._bFreeState == 1) {
            this.showGetFreeTimes(this.gameEndData.cbFreeAdd);
        } else if (this.winAniIdx < 0 || this._bSpecialGame) {
            log('delayStartNextRoll')
            this.delayStartNextRoll(0);
        }
    }

    onClickSkip() {
        this.playButtonEffect();
        let scoreNode = this.resultNode.getChildByName("mask").getChildByName("scoreNode");
        this.skipScoreAdd(scoreNode.getChildByName("score").getComponent(Label), scoreNode.getChildByName("score2").getComponent(Label))
    }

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
            gAni.setAnimation(0, 'a' + (this.winAniIdx > 3 ? 3 : this.winAniIdx), true);
            if (this.winAniIdx > 2) {
                this.playJackpotAni();
            }
        } else {
            goldNode.active = false;
        }
        this.isPlayingScoreAddAni = true;
        anii.clearTracks();
        anii.setAnimation(0, "a1", false);
        anii.addAnimation(0, "a2", true);
        // this.resultNode.stopAllActions();
        tween(this.resultNode).stop()
        tween()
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

    public upScoreLabel1 = null;
    playScoreAddAni(sLabel: any, sLabel2: any) {
        let start = 0;
        let bet = this.gameConfig.nJetton[this.curBetIndex];
        let endScore = GameTool.formatString2Score(this.needPlayinfScore);
        let add = (bet / 100);
        this.upScoreLabel1 = () => {
            start += add;
            if (start >= Number(endScore)) {
                this.skipScoreAdd(sLabel, sLabel2);
            } else {
                sLabel.string = Math.floor(start);
                sLabel2.string = (((start - Math.floor(start)).toFixed(2)).toString()).slice(1);
            }
        }
        if (this.upScoreLabel1) {
            this.unschedule(this.upScoreLabel1);
        }
        this.schedule(this.upScoreLabel1, 0.01);
    }

    skipScoreAdd(sLabel: any, sLabel2: any) {
        this.isPlayingScoreAddAni = false;
        if (this.upScoreLabel1) {
            this.unschedule(this.upScoreLabel1);
        }
        let score = Number(GameTool.formatString2Score(this.needPlayinfScore));
        sLabel.string = Math.floor(score);
        sLabel2.string = (((score - Math.floor(score)).toFixed(2)).toString()).slice(1);
        this.delayStartNextRoll(0.5);
    }

    hideResultPanel() {
        this.resultNode.active = false;
    }

    changeGameState(state: any) {
        this._gameState = state;
    }

    upBetAddOrDelState() {
        this.upBtnInteractable(this.delBtn, this.curBetIndex > 0);
        this.upBtnInteractable(this.addBtn, this.curBetIndex < this.bets.length - 1);
    }

    upBtnInteractable(btn: any, state: boolean) {
        btn.getComponent(Button).interactable = state;
    }

    onClickResultMask() {
        if (this.isPlayingScoreAddAni) {
            this.onClickSkip();
        } else {
            this.hideResultPanel();
        }
    }

    public playinfScore = 0;
    addGameWinScore(score: any) {
        this.allWinScore += score;
        this.playinfScore = this.allWinScore;
        this.winScoreLabel.string = (this.allWinScore / 100).toFixed(2);
    }

    playAddScoreMulti(scoreNode: any, multi: any, idx: any) {
        let node: Node = instantiate(scoreNode);
        scoreNode.active = false;
        node.active = true;
        let startPos = v3(scoreNode.parent.parent.parent.x + 56, scoreNode.parent.parent.y);
        node.position = startPos;
        node.parent = this.node;
        tween(node)
            .delay(1.2 * idx + 0.3)
            .call(() => {
                this.playEffect('qiufly')
            })
            .to(0.7, { position: v3(node.position.x, startPos.y + 10, node.position.z), scale: v3(1.5, 1.5, 1.5) })
            .to(0.5, { position: v3(0, -328) })
            .call(() => {
                node.active = false;
                if (idx == 0) {
                    this.playEndScoreAdd(multi - 1);
                } else {
                    this.playEndScoreAdd(multi);
                }
                node.destroy();
            })
            .start()
    }

    public upScoreLabel = null;
    playEndScoreAdd(multi: any) {
        let startScore = this.playinfScore;
        let endScore = this.playinfScore + this.allWinScore * multi;
        let add = Math.floor((endScore - startScore) / 20);
        if (add <= 0) {
            add = 1;
        }
        if (this.upScoreLabel) {
            this.unschedule(this.upScoreLabel);
        }
        this.upScoreLabel = () => {
            startScore += add;
            if (startScore >= endScore) {
                this.unschedule(this.upScoreLabel);
                this.playinfScore = endScore;
                this.winScoreLabel.string = (endScore / 100).toFixed(2);
            } else {
                this.winScoreLabel.string = (startScore / 100).toFixed(2);
            }
        }
        this.schedule(this.upScoreLabel, 0.01);
    }

    public winAniIdx = 0;
    public gameEndData = null;
    showGameWinScore() {
        this.winAniIdx = -1;
        this.needPlayinfScore = this.gameEndData.m_lottery_size;
        let score = this.gameEndData.m_lottery_size;
        let timers = score / this.gameConfig.nJetton[this.curBetIndex];
        this._currentScore = this._lastScore;
        this.upPlayerScore(this._currentScore);
        if (score <= 0) {
            this.showGameEnd();
            return;
        }
        this.playSoundByTimes(timers);
        this.winScoreLabel.string = (this.needPlayinfScore / 100).toFixed(2)//Global.formatString2Score(this.needPlayinfScore); 
        if (this.winAniIdx >= 0) {
            this.showResultPanel();
        }
        this.showGameEnd();
    }

    delayStartNextRoll(delayTime: any) {
        this.changeGameState(0);
        // tween(this.node).stop()
        Tween.stopAllByTarget(this.node)
        tween(this.node)
            .delay(delayTime)
            .call(() => {
                if (this._bAutoGame) {    //自动游戏时 
                    this.onStartRoll();
                } else {
                    this.upBtnInteractable(this.startBtn, true);
                    this.resetAllBtn();
                }
            })
            .start()
    }

    playJackpotAni() {
        this.delayShowJackpotSweepTime += 5;
        this.jackpotAni.node.active = true;
        this.jackpotAni.clearTracks();
        this.jackpotAni.setAnimation(0, 'a2', false);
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
        tween(sstr).stop()
        sstr.active = false;
        // aniNode.stopAllActions();
        tween(aniNode).stop()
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

    public needPlayinfScore = 0;
    public isPlayingScoreAddAni = false;

    showJackpotWin(score: any) {
        this.needPlayinfScore = score;
        this.playEffectByID(4);
        this.playJackpotAni();
        let winNode = this.node.getChildByName("freeWin");
        winNode.active = true;
        let node = winNode.getChildByName("mask");
        let scoreNode = node.getChildByName("Node").getChildByName("score1");
        let scoreNode1 = node.getChildByName("Node").getChildByName("score2");
        // scoreNode.stopAllActions(); 
        // scoreNode1.stopAllActions(); 

        tween(scoreNode).stop()
        tween(scoreNode1).stop()

        scoreNode.active = true;
        scoreNode1.active = true;
        let scoreLabel = scoreNode.getComponent(Label);
        let scoreLabel1 = scoreNode1.getComponent(Label);
        scoreLabel.string = '0';
        scoreLabel1.string = '.00';
        let ani = node.getComponent(sp.Skeleton);
        ani.clearTracks();
        ani.setAnimation(0, "a1", false);
        this.isPlayingScoreAddAni = true;
        ani.setCompleteListener(() => {
            ani.setCompleteListener(null)
            ani.setAnimation(0, "a2", true);
            scoreNode.active = true;
            scoreNode1.active = true;
            this.playFreeWinAddAni(scoreNode.getComponent(Label), scoreNode1.getComponent(Label));
        })
    }

    hideJackpotWin() {
        let winNode = this.node.getChildByName("freeWin");
        // winNode.stopAllActions(); 
        tween(winNode).stop()
        winNode.active = false;
        this.rollPanel.resumeShowPrizes();
    }

    onClickJackpotMask() {
        if (this.isPlayingScoreAddAni) {
            this.onClickSkipFreeWin();
        } else {
            this.hideJackpotWin();
        }
    }

    onClickSkipFreeWin() {
        if (this.isPlayingScoreAddAni) {
            let winNode = this.node.getChildByName("freeWin").getChildByName("mask").getChildByName("Node");
            this.skipFreeWinAdd(winNode.getChildByName("score1").getComponent(Label), winNode.getChildByName("score2").getComponent(Label));
        } else {
            this.hideJackpotWin();
        }
    }

    onClickFreeWinStart() {
    }

    public upFreeWinLabel = null;

    playFreeWinAddAni(sLabel: any, sLabel1: any) {
        sLabel.string = '0';
        sLabel1.string = '.00';
        let start = 0;
        let bet = this.gameConfig.nJetton[this.curBetIndex];
        let endScore = Number(GameTool.formatString2Score(this.needPlayinfScore));
        let add = bet / 100;
        if (add <= 0) {
            add = 1;
        }
        if (this.upFreeWinLabel) {
            this.unschedule(this.upFreeWinLabel);
        }
        this.upFreeWinLabel = () => {
            start += add;
            if (start >= endScore) {
                this.skipFreeWinAdd(sLabel, sLabel1);
            } else {
                sLabel.string = Math.floor(start);
                sLabel1.string = ((parseFloat(String(start - Math.floor(start))).toFixed(2)).toString()).slice(1);
            }
        }
        if (this.upFreeWinLabel) {
            this.unschedule(this.upFreeWinLabel);
        }
        this.schedule(this.upFreeWinLabel, 0.01);
    }

    skipFreeWinAdd(sLabel: any, sLabel1: any) {
        if (this.upFreeWinLabel) {
            this.unschedule(this.upFreeWinLabel);
        }
        this.isPlayingScoreAddAni = false;
        let score = Number(GameTool.formatString2Score(this.needPlayinfScore));
        sLabel.string = Math.floor(score);
        sLabel1.string = (((score - Math.floor(score)).toFixed(2)).toString()).slice(1);
        if (this._bAutoGame) {
            tween(this.node.getChildByName("freeWin"))
                .delay(1.5)
                .call(() => {
                    this.hideJackpotWin();
                })
                .start()
        }
    }

    changeFreeWinBtn(bSkip: any) {
        let winNode = this.node.getChildByName("freeWin").getChildByName("mask"); 
        winNode.getChildByName("btn_start").active = !bSkip; 
        winNode.getChildByName("btn_skip").active = bSkip; 
    }

    changeBtnState(bEnd: any) {
        this.startBtn.active = !bEnd; 
    }

    refrushBet() {
        this.upBetAddOrDelState();
        let bet = this.bets[this.curBetIndex];
        this.betNode.getChildByName("allbet").getComponent(Label).string = GameTool.formatString2Score(bet);
    }

    getButtonIsEffect(node:Node){
        if(node && node.getComponent(Button)){
            return node.getComponent(Button).interactable;
        }
        return true;
    }
    onClickStart() {
        if(!this.getButtonIsEffect(this.startBtn)){
            log("[onClickStart] cannot click")
            // test
            return
        }
        log("[tangligen] OlympusGameSence onClickStart")
        this.playButtonEffect();
        this.onStartRoll();
    }

    public _bAutoGame = false;
    public _nAutoCount = -1;
    onClickQuick(event: any) {
        if(!this.getButtonIsEffect(this.quickBtn)){
            log("[onClickQuick] cannot click")
            return
        }
        this.playButtonEffect();
        this._bAutoGame = !event.target.getComponent(Toggle).isChecked;
        this._nAutoCount = -1;
    }

    private _menuLayer: Node = null;
    onClickMenu() {
        log("[onClickMenu]")
        this.playButtonEffect();
        if (!this._menuLayer) {
            this._menuLayer = instantiate(this.m_gameMenu);
            this._menuLayer.getComponent(GameMenu).setCloseFunc(() => {
                this.node.getChildByName("MenuNode").active = false;
            })
            this._menuLayer.getComponent(GameMenu).onBtnBangZhu = ()=>{
                this.showRule()
            }
            this._menuLayer.getComponent(GameMenu).onClickLeave = ()=>{
                if (!this._gameEnd || this._nFreeCount > 0) {
                    ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("gameComStr"));
                    return;
                }
                GameFrameEngine.getInstance().StandUp(1);
                SceneManager.getInstance().showWaitLayer()
            }

            this._menuLayer.position = v3(0)
            this.node.getChildByName("MenuNode").addChild(this._menuLayer)
        }
        this.node.getChildByName("MenuNode").active = true;
        // this._menuLayer.active = true;
        // UIHelper.loadRes('GamePrefabs/Public/GameMenu', Prefab, (prefab)=>{ 
        // if (!this._ruleNode) { 
        // this._ruleNode = instantiate(prefab); 
        // this._ruleNode.parent = this.node.getChildByName("MenuNode"); 
        // } 
        // this._ruleNode.getComponent("GameMenu").show(); 
        // this._ruleNode.getComponent("GameMenu").onBtnBangZhu = ()=>{ 
        // this.showRule(); 
        // } 
        // }) 
    }

    onHideRule() {
        this.ruleNode.active = false; 
    }

    showRule() {
        // Global.print("展示规则"); 
        if(this._menuLayer) { 
            this._menuLayer.parent.active = false; 
        } 
        this.ruleNode.active = true; 
    }

    onClickAdd() {
        if(!this.getButtonIsEffect(this.addBtn)){
            log("[onClickAdd] cannot click")
            return
        }
        this.curBetIndex++;
        this.playButtonEffect();
        this.refrushBet();
    }

    onClickDel() {
        if(!this.getButtonIsEffect(this.delBtn)){
            log("[onClickDel] cannot click")
            return
        }
        this.curBetIndex--;
        this.playButtonEffect();
        this.refrushBet();
    }

    onClickSet() {
        // this.playButtonEffect(); 
        // this.setPanel.active = true; 
        // this.changeAudioBtnState(); 
    }

    public _nFreeCount = 0;
    onClickExit() {
        if (!this._gameEnd || this._nFreeCount > 0) {
            ExternalFun.getToastLayer().showToast(1.5, GlobalLanText.getStr("gameComStr"));
            return;
        }
        // todo

        // game.end(); 
    }

    public _bSpecialGame = false;
    showCenterNormal() {
        if (this._bSpecialGame) return;
        this.allWinScore = 0;
        this.node.getChildByName("RoomInfoNode").getChildByName("img_1").getChildByName("winNode").active = true;
        this.node.getChildByName("RoomInfoNode").getChildByName("img_1").getChildByName("winNode").getChildByName("score").getComponent(Label).string = "0.00"
    }

    onClickRule() {
        // this.playButtonEffect(); 
        // UIHelper.loadRes('resourcesPrefab/ruleNode', Prefab, (prefab)=>{ 
        // if (!this._ruleNode) { 
        // this._ruleNode = instantiate(prefab); 
        // this._ruleNode.parent = this.node; 
        // } 
        // this._ruleNode.getComponent("FruitRule").show(); 
        // }) 
    }

    upPlayerScore(score: any) {
        // vv.globalUserInfo.setUserScore(score); 
        log("[upPlayerScore] score", score)
        // score = 5015.15
        // this.playerScore.string = GameTool.formatString2Score(Math.ceil(score*100))
        this.playerScore.string = Number(score).toFixed(2) + ""
        // this.playerScore.string = Number(GameTool.formatString2Score(score*100)).toFixed(2) + "";
    }

    onUserEnter(clientUserItem: any) {
        // this._currentScore = clientUserItem.GetUserScore(); 
        // this._lastScore = this._currentScore; 
        // this.upPlayerScore(this._lastScore); 
    }

    upPlayerInfo(score: any) {
        // this._lastScore = clientUserItem.GetUserScore(); 
        this._lastScore = score
    }

    playSoundByTimes(_times: any) {
        if (_times <= 0) return;
        log("[playSoundByTimes] winTimes:" + _times)
        let id = 1;
        if (_times > 120) {
            id = 15;
            this.winAniIdx = 3;
        } else if (_times > 100) {
            id = 14;
            this.winAniIdx = 3;
        } else if (_times > 80) {
            id = 13;
            this.winAniIdx = 3;
        } else if (_times > 64) {
            id = 12;
            this.winAniIdx = 3;
        } else if (_times > 48) {
            id = 11;
            this.winAniIdx = 3;
        } else if (_times > 32) {
            id = 10;
            this.winAniIdx = 3;
        } else if (_times > 20) {
            id = 9;
            this.winAniIdx = 3;
        } else if (_times > 12) {
            id = 8;
            this.winAniIdx = 3;
        } else if (_times > 8) {
            id = 5;
            this.winAniIdx = 2;
        } else if (_times > 4) {
            id = 4;
            this.winAniIdx = 1;
        } else if (_times > 2) {
            id = 3;
            this.winAniIdx = 0;
        } else if (_times > 1) {
            id = 2;
            this.winAniIdx = -1;
        }
        this.playEffectByID(this.winAniIdx);
    }
    public playingEffectID = -1;
    playEffectByID(id: any) {
        let audioC = this.audioArr[id];
        if (audioC) {
            // this.playingEffectID = vv.audioMgr.playEffectByAudioClip(audioC); 
            AudioPlay.getInstance().playEffect1(audioC);
            this.playingEffectID = 1;
        }
    }

    playButtonEffect() {
        // this.playEffect("button"); 
        AudioPlay.getInstance().playEffect("audio/button", false, OLYMPUS_BUNDLE_NAME);
    }

    playEffect(effName: any, needStop = false) {
        // if(needStop) 
        // AudioPlay.getInstance().stopEffect()
        // vv.audioMgr.stopAllEffects(); 
        // vv.audioMgr.playSFX(effName);  
        AudioPlay.getInstance().playEffect(`audio/${effName}`, false, OLYMPUS_BUNDLE_NAME);
    }

}
