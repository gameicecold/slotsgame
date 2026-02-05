import { _decorator, Button, Component, Label, log, Node } from 'cc';
import { CRASHBase } from './CRASHBase';
import { CRASHMap } from './CRASHMap';
import { CRASHAudioManager } from './CRASHAudioManager';
import { ExternalFun } from '../../../Script/External/ExternalFun';
import { GameFrameEngine } from '../../../Script/Model/GameFrameEngine';
import { CrashSocketManager } from './manager/CrashSocketManager';
import SceneManager from '../../../Script/Model/SceneManager';
const { ccclass } = _decorator;
const openTest = false;

@ccclass('CRASHButtonManager')
export class CRASHButtonManager extends Component {

    onLoad() {
        this.initData();
        this.initButton();
    }

    public baseScript: CRASHBase = null
    public CRASHMap: CRASHMap = null
    public CRASHAudioManager: CRASHAudioManager = null;
    public scriptName = "CRASHButtonManager";
    public scrollView_chip: Node = null;
    public scrollView_chat: Node = null
    public label_chipScore: Node = null
    public button_num1: Node = null
    public button_num2: Node = null
    public button_num3: Node = null
    public button_num4: Node = null
    public button_num5: Node = null
    public button_num6: Node = null
    public button_menu: Node = null
    // public button_chipState: Node = null
    public button_cashOut: Node = null
    public layer_menu: Node = null
    public button_back: Node = null
    public button_exit: Node = null

    // public button_exit.addComponent(Button);
    public button_sendChat: Node = null
    public m_NowChip = 0;
    // public layer_menu.originalX = this.layer_menu.x = winSize.width / -2;

    initData() {
        // this.CServerItem = CServerItem.CServerItem.get(); 

        this.baseScript = this.node.getComponent(CRASHBase);
        this.CRASHMap = this.node.getChildByPath("layer_map/map").getComponent(CRASHMap);
        this.CRASHAudioManager = this.node.getComponent(CRASHAudioManager);
        this.scriptName = "CRASHButtonManager";
        this.scrollView_chip = this.node.getChildByPath("layer_scroll/scrollView_chip");
        this.scrollView_chat = this.node.getChildByPath("layer_scroll/scrollView_chat");
        this.label_chipScore = this.node.getChildByPath("layer_input/label_chipScore");
        this.label_chipScore["lockState"] = false;
        this.label_chipScore["lockState2"] = false;
        this.button_num1 = this.node.getChildByPath("layer_button/button_num1");
        this.button_num2 = this.node.getChildByPath("layer_button/button_num2");
        this.button_num3 = this.node.getChildByPath("layer_button/button_num3");
        this.button_num4 = this.node.getChildByPath("layer_button/button_num4");
        this.button_num5 = this.node.getChildByPath("layer_button/button_num5");
        this.button_num6 = this.node.getChildByPath("layer_button/button_num6");
        this.button_menu = this.node.getChildByPath("layer_button/button_menu");
        // this.button_chipState = this.node.getChildByPath("layer_button/button_chipState");
        this.button_cashOut = this.node.getChildByPath("layer_button/button_cashOut");
        this.layer_menu = this.node.getChildByPath("layer_menu");
        // this.button_back = this.node.getChildByPath("layer_menu/sprite_setBG/button_back");
        this.button_exit = this.node.getChildByPath("layer_menu/sprite_setBG/button_exit");
        // this.button_exit.addComponent(Button);
        this.button_sendChat = this.node.getChildByPath("layer_scroll/scrollView_chat/button_sendChat");
        // this.layer_menu.originalX = this.layer_menu.x = winSize.width / -2;
    }

    initButton() {


        // this.bindButtonEffect(this.button_num1, "chipScoreChange", "-100");
        // this.bindButtonEffect(this.button_num2, "chipScoreChange", "-10");
        // this.bindButtonEffect(this.button_num3, "chipScoreChange", "/");
        // this.bindButtonEffect(this.button_num4, "chipScoreChange", "100");
        // this.bindButtonEffect(this.button_num5, "chipScoreChange", "10");
        // this.bindButtonEffect(this.button_num6, "chipScoreChange", "*");

        // this.bindButtonEffect(this.button_chipState, "sendChipToServer", "*");
        // this.bindButtonEffect(this.button_cashOut, "sendJumpToServer", "*");
        
        this.bindButtonEffect(this.button_menu, "openMenu", "*");

        // this.bindButtonEffect(this.button_back, "closeMenu", "*");
        this.bindButtonEffect(this.button_exit, "backHome", "*");

        // this.bindButtonEffect(this.button_sendChat, "sendChatNotice", "*");

    }
    bindButtonEffect(eventNode: Node, eventName, cData = "") {
        let eventHd = new Component.EventHandler()
        eventHd.target = this.node
        eventHd.handler = eventName
        eventHd.customEventData = cData
        eventHd.component = "CRASHButtonManager"
        eventNode.getComponent(Button).clickEvents.push(eventHd)
    }

    backHome() {
        SceneManager.getInstance().showWaitLayer(10)
        this.CRASHAudioManager.playButton();
        GameFrameEngine.getInstance().StandUp(1)
    }

    changeScroll(event: any, data: any) {
        // this.CRASHAudioManager.playButton(); 
        // this.scrollView_chip.opacity = data == 1 ? 255 : 0; 
        // this.scrollView_chat.active = data == 2; 
    }

    reSetChipScore() {
        let label_chipScore = this.label_chipScore.getComponent(Label);
        // let score = this.baseScript.label_score.getComponent(Label).string;
        // score = score.split("R$: ")[1];
        let score = this.baseScript.m_MyScore
        if (this.baseScript.needRecharge && !this.baseScript.isVip) {
            this.label_chipScore["lockState2"] = true;
            label_chipScore.string = "Recarregar pode apostar";
        } else if (score < this.baseScript.miniBet && this.baseScript.serverCanBet == false) {
            this.label_chipScore["lockState"] = true;
            label_chipScore.string = "Transporte mínimo: R$" + this.baseScript.miniBet;
        } else if (score >= parseInt(label_chipScore.string)) {

        }
        // else if (score >= this.baseScript.chipLowLimit) {
        //     this.label_chipScore["lockState"] = false;
        //     label_chipScore.string = this.baseScript.chipLowLimit + "";
        //     this.m_NowChip = this.baseScript.chipLowLimit

        // } else {
        //     this.label_chipScore["lockState"] = true;
        //     label_chipScore.string = "Aposta mínima: R$" + this.baseScript.chipLowLimit;
        // }
    }

    chipScoreChange(event: any, data: any) {
        // test
        log("[chipScoreChange] data", data)
        this.CRASHAudioManager.playButton()
        if (openTest) {
            this.testGameFunc(data)
            return
        }
        // this.baseScript.autoStartGame()
        // return
        // let num = this.label_chipScore.getComponent(Label).string;
        let num = this.m_NowChip;
        // let score = this.baseScript.label_score.getComponent(Label).string;
        // score = score.split("R$: ")[1];
        if (this.baseScript.isBet) {
            return;
        } else 
        if (this.label_chipScore["lockState2"]) {
            ExternalFun.getToastLayer().showToast(1.5, "Você deve recarregar qualquer quantia antes de poder apostar")
            return;
        } else if (this.label_chipScore["lockState"]) {
            ExternalFun.getToastLayer().showToast(1.5, num + "")
            return;
        }
        // else 
        if (this.baseScript.serverCanBet == false) {
            // ExternalFun.getToastLayer().showToast(1.5, "Transporte mínimo: R$" + this.baseScript.miniBet)
            return
        }
        let chip = 0;
        if (data == "/") {
            chip = Math.floor(Number(num) / 2);
        } else if (data == "*") {
            chip = Number(num) * 2;
        } else {
            chip = num + parseInt(data);
        }
        // let maxScore = this.baseScript.label_score.getComponent(Label).string;
        // maxScore = maxScore.split("R$: ")[1];
        let maxScore = this.baseScript.m_MyScore

        if (chip < this.baseScript.chipLowLimit) {
            chip = this.baseScript.chipLowLimit;
            ExternalFun.getToastLayer().showToast(1.5, "Aposte com um mínimo de " + this.baseScript.chipLowLimit + " fichas")
        }

        if (chip > Number(maxScore)) {
            chip = Number(maxScore);
        }

        // if (chip > this.baseScript.chipHighLimit) {
        //     chip = this.baseScript.chipHighLimit;
        //     ExternalFun.getToastLayer().showToast(1.5, "O valor da aposta não pode ser superior a " + this.baseScript.chipHighLimit)
        // }
        this.label_chipScore.getComponent(Label).string = Math.floor(chip) + "";
        this.m_NowChip = Math.floor(chip);
    }

    sendChipToServer() {
        if (!this.baseScript.serverCanBet) {
            log("[sendChipToServer] alread bet")
            return
        }
        // let score = this.baseScript.label_score.getComponent(Label).string;
        // score = parseFloat(score.split("R$: ")[1]);

        let score = this.baseScript.m_MyScore
        if (this.label_chipScore["lockState2"]) {
            // topTipMsg.showTopTipMsg("Você deve recarregar qualquer quantia antes de poder apostar");
            ExternalFun.getToastLayer().showToast(1.5, "Você deve recarregar qualquer quantia antes de poder apostar")

        } else if (this.label_chipScore["lockState"]) {
            // topTipMsg.showTopTipMsg(this.label_chipScore.getComponent(Label).string);
            ExternalFun.getToastLayer().showToast(1.5, this.label_chipScore.getComponent(Label).string)
            return;
        }
        // else if (this.baseScript.serverCanBet == false) {
        //     // topTipMsg.showTopTipMsg("Transporte mínimo: R$" + this.baseScript.miniBet);
        //     ExternalFun.getToastLayer().showToast(1.5, "Transporte mínimo: R$" + this.baseScript.miniBet)
        // }
        // let chip = this.label_chipScore.getComponent(Label).string;
        // todo
        // let arrayBuffer = new ArrayBuffer(8 + 8);
        // let dv = new DataView(arrayBuffer);
        // dv.pos = 8;
        // Global.WriteLL(dv, chip * 100);
        // this.CServerItem.SendSocketData(ProtocolGameServer.MDM_GF_GAME, CRASHProto.typeCode.SUB_C_PLACE_JETTON, dv);
        // CrashSocketManager.instance.sendChipToJoinGame(this.m_NowChip);
    }

    sendJumpToServer() {
        // this.CRASHAudioManager.playJump(); 
        // let arrayBuffer = new ArrayBuffer(8 + 2); 
        // let dv = new DataView(arrayBuffer); 
        // dv.pos = 8; 
        // Global.SetInt16(dv, this.CRASHMap.jumpID - 1); 
        // this.CServerItem.SendSocketData(ProtocolGameServer.MDM_GF_GAME, CRASHProto.typeCode.SUB_C_ROCK_DOWN, dv); 
    }

    openMenu() {
        this.layer_menu.active = true;
        // this.layer_menu.stopAllActions(); 
        // this.layer_menu.runAction(moveTo(0.3, v2(this.layer_menu.originalX + this.layer_menu.width, 0)).easing(easeSineOut())); 
    }

    // public lockMenu = false;
    closeMenu() {
        this.layer_menu.active = false;
        // if (this.lockMenu) { return; } 
        // this.lockMenu = true; 

        // this.layer_menu.stopAllActions(); 
        // this.layer_menu.runAction(sequence( 
        // moveTo(0.3, v2(this.layer_menu.originalX, 0)).easing(easeSineIn()), 
        // callFunc(() => { 
        // this.lockMenu = false; 
        // this.layer_menu.active = false; 
        // }) 
        // )); 
    }

    sendChatNotice() {
        // let txt = this.node.getChildByPath("layer_scroll/scrollView_chat/EditBox", this.node).getComponent(EditBox).string; 
        // let data = ProtocolGameServer.CMD_GR_C_TableTalk.data(); 
        // let reg = /[\u4e00-\u9fa5]/g; 
        // txt = txt.replace(reg, ""); 
        // let regex = /[1-9]{2}\-?[2-9]{1}\d{3,4}\-?\d{4}$/g; 
        // if (txt.indexOf("www") >= 0 || txt.indexOf("http") >= 0 || txt.indexOf("https") >= 0 || txt.indexOf("com") >= 0) { 
        // topTipMsg.showTopTipMsg("Não envie endereços de sites"); 
        // return; 
        // } else if (regex.test(txt)) { 
        // topTipMsg.showTopTipMsg("Proibir a inserção do número de celular"); 
        // return; 
        // } else if (txt.trim() == "") { 
        // topTipMsg.showTopTipMsg("A entrada não pode estar vazia"); 
        // return; 
        // } 
        // data.ChairID = this.baseScript.myselfPlayer.getChairID(); 
        // data.Type = ProtocolGameServer.CMD_GR_C_TableTalk.TYPE_WORD; 
        // data.String = txt; 
        // let arrayBuffer = new ArrayBuffer(138 + data.TalkSize + 8); 
        // let dv = new DataView(arrayBuffer); 
        // dv.pos = 8; 
        // Global.SetUint8(dv, data.Type); 
        // Global.SetUint8(dv, data.ChairID); 
        // Global.WriteChar(dv, data.String, 128); 
        // Global.SetUint32(dv, data.TalkSize); 
        // for (let index = 0; index < data.TalkSize; index++) { 
        // Global.SetUint8(dv, data.TalkData[index]); 
        // } 
        // this.CServerItem.SendSocketData(ProtocolGameServer.MDM_GF_FRAME, ProtocolGameServer.SUB_GR_TABLE_TALK, dv); 
    }

    testGameFunc(info: string) {
        // test
        switch (info) {
            case "100":
                {
                    // CrashSocketManager.instance.sendChipToJoinGame(1)
                }
                break;
            case "-100":
                {
                    // CrashSocketManager.instance.sendChipToJoinGame1(2)
                }
                break
            case "10":
                {
                    // this.baseScript.autoStartGame()
                }
                break
            case "*":
                {

                }
                break
            case "-10":
                {

                }
                break
            default:
                break;
        }
    }
}