import { _decorator, builtinResMgr, Button, color, Component, EditBox, Label, log, Node, Sprite } from 'cc';
import { CRASHBase } from './CRASHBase';
import { CrashEventManager } from './manager/CrashEventManager';
import { CRASHAudioManager } from './CRASHAudioManager';
import { CrashSocketManager } from './manager/CrashSocketManager';
import GameTool from '../../../Script/Game/GameTool';
const { ccclass, property } = _decorator;


@ccclass('CrashChipButton')
export class CrashChipButton extends Component {
    // 自动下注
    @property(Node)
    choiceBtn1: Node = null;

    @property(Node)
    uchoiceBtn1: Node = null;

    // 自动下车
    @property(Node)
    choiceBtn2: Node = null;

    @property(Node)
    uchoiceBtn2: Node = null;

    @property(EditBox)
    editInputBet: EditBox = null;

    @property(Node)
    addBet: Node = null;

    @property(Node)
    reduceBet: Node = null;

    @property(Node)
    btnLayerout: Node = null;

    @property(Node)
    btnChip: Node = null;

    @property(EditBox)
    editInputX: EditBox = null;

    @property(Label)
    textLa1:Label = null;

    @property(Label)
    textLa2:Label = null;

    private m_baseScript: CRASHBase = null;
    private m_CRASHAudioManager: CRASHAudioManager = null;
    public m_currentChip = 0;
    public m_currentX = 2;
    public m_btnType = 1;
    public m_chipOk = false;
    start() {
        this.m_baseScript = this.node.parent.parent.getComponent(CRASHBase);
        this.m_CRASHAudioManager = this.node.parent.parent.getComponent(CRASHAudioManager);

        this.choiceBtn1.on(Node.EventType.TOUCH_END, this.btnCallBack, this)
        this.choiceBtn2.on(Node.EventType.TOUCH_END, this.btnCallBack, this)
        this.uchoiceBtn1.on(Node.EventType.TOUCH_END, this.btnCallBack, this)
        this.uchoiceBtn2.on(Node.EventType.TOUCH_END, this.btnCallBack, this)

        this.addBet.on(Node.EventType.TOUCH_END, this.btnCallBack, this)
        this.reduceBet.on(Node.EventType.TOUCH_END, this.btnCallBack, this)
        this.btnChip.on(Node.EventType.TOUCH_END, this.btnCallBack1, this)

        let eventHd = new Component.EventHandler()
        eventHd.target = this.node
        eventHd.handler = "editChipsCallBack"
        eventHd.customEventData = ""
        eventHd.component = "CrashChipButton"
        this.editInputBet.editingDidEnded.push(eventHd);

        eventHd = new Component.EventHandler()
        eventHd.target = this.node
        eventHd.handler = "editXCallBack"
        eventHd.customEventData = ""
        eventHd.component = "CrashChipButton"
        this.editInputX.editingDidEnded.push(eventHd);


        let addText = [5, 10, 20, 50]
        for (let index = 0; index < this.btnLayerout.children.length; index++) {
            this.btnLayerout.children[index].getChildByName("textlb").getComponent(Label).string = `+${addText[index]}`
            this.btnLayerout.children[index]["addBet"] = addText[index];
            this.btnLayerout.children[index].on(Node.EventType.TOUCH_END, this.addBtnCallBack, this)
        }
        // 可下注
        this.updateBtnStatus();
        // this.m_baseScript.miniBet
        CrashEventManager.instance.registerMsg("CRASH_init_scene", this.initGameScene, this)

        CrashEventManager.instance.registerMsg("CRASH_SCORE_UPDATE", this.playerScoreUpdate, this)
    }

    addBtnCallBack(event) {
        if (this.isJoinGame()) {
            return
        }
        // 只要下注了 就不能 add了
        if (this.m_chipOk) {
            log("[addBtnCallBack] 1add forbid")
            return
        }
        if (this.m_btnStatus == 1) {
            log("[addBtnCallBack] add forbid")
            return
        }

        let tg = event.target
        log("[addBtnCallBack] txt", tg["addBet"]);
        this.m_currentChip += Number(tg["addBet"])
        this.m_currentChip = Number(this.m_currentChip.toFixed(2))
        if (this.m_currentChip > this.m_baseScript.m_MyScore) {
            this.setCurrentChips(this.m_baseScript.m_MyScore);
        } else {
            this.setCurrentChips(this.m_currentChip);
        }
    }
    textChange(la:Label, tg = 0){
        // 0 normal 1 forbid
        switch (tg) {
            case 0:
                {
                    la.color = color("FFFFFF")
                    break;
                }
            case 1:
                {
                    la.color = color("938DB0")
                    break;
                }
        
            default:
                break;
        }
    }

    editChipsCallBack(event) {
        // 如果直接 加入了游戏 则无法修改
        if (this.isJoinGame()) {
            // this.editInputBet.string = this.m_currentChip + ""
            this.setCurrentChips(this.m_currentChip);
            return
        }
        if (this.m_btnStatus == 1) {
            this.setCurrentChips(this.m_currentChip);
            return
        }
        if (this.m_chipOk) {
            this.setCurrentChips(this.m_currentChip);
            return
        }

        let cChips = this.editInputBet.string;
        log("[editChipsCallBack] cChips", cChips);
        if (!GameTool.isPositiveNumber(cChips)) {
            cChips = this.m_baseScript.miniBet + ""
        }
        this.m_currentChip = Number(parseFloat(cChips).toFixed(2));

        if (this.m_currentChip < this.m_baseScript.miniBet) {
            this.setCurrentChips(this.m_baseScript.miniBet);
        } else if (this.m_currentChip > this.m_baseScript.m_MyScore) {
            this.setCurrentChips(this.m_baseScript.m_MyScore);
        } else {
            this.setCurrentChips(this.m_currentChip);
        }

    }

    // x1.1
    // 100
    editXCallBack(event) {
        let xn = this.editInputX.string;
        if (!GameTool.isPositiveNumber(xn)) {
            xn = "2.00"
        }
        let tstr = parseFloat(xn).toFixed(2)

        if (parseFloat(tstr) >= 100) {
            tstr = "100.00";
        } else if (parseFloat(tstr) <= 1.1) {
            tstr = "1.10";
        }

        this.editInputX.string = tstr
        this.m_currentX = parseFloat(tstr);
    }

    initGameScene() {
        log("[CrashChipButton] initGameScene")

        this.setCurrentChips(this.m_baseScript.miniBet)
        if (this.m_baseScript.serverCanBet) {
            this.updateBtnStatus()
        } else {
            this.updateBtnStatus(1)
        }
    }

    playerScoreUpdate() {

    }

    setCurrentChips(cp = 0) {
        cp = Number(cp.toFixed(2))
        this.editInputBet.string = cp + "";
        this.m_currentChip = cp
    }

    // 自动下注
    public m_autoChips = false;
    // 自动下车 (当达到 指定倍数 自动下车)
    public m_autoX = false;

    btnAutoChip() {
        this.btnCallBack1({ target: this.btnChip })
    }
    btnCallBack(event) {
        let tg = event.target;
        this.m_CRASHAudioManager.playButton();
        if (tg == this.choiceBtn1) {
            if (this.m_btnStatus == 1) {
                log("[btnCallBack] auto forbid")
                return
            }
            // 取消 自动下注
            this.uchoiceBtn1.active = true;
            this.choiceBtn1.active = false;
            this.m_autoChips = false;


        } else if (tg == this.uchoiceBtn1) {
            if (this.m_btnStatus == 1) {
                log("[btnCallBack] auto forbid")
                return
            }

            this.uchoiceBtn1.active = false;
            this.choiceBtn1.active = true;
            this.m_autoChips = true;
            // 如果当前没下注 这下注 todo
            if (!this.m_chipOk) {
                this.btnAutoChip();
            }

        } else if (tg == this.choiceBtn2) {
            if (this.m_btnStatus == 1) {
                log("[btnCallBack] down forbid")
                return
            }

            if (this.m_chipOk) {
                log("[btnCallBack] already chip forbid1")
                return
            }
            
            this.uchoiceBtn2.active = true;
            this.choiceBtn2.active = false;
            this.m_autoX = false;
            // 取消 自动下车

        } else if (tg == this.uchoiceBtn2) {
            if (this.m_btnStatus == 1) {
                log("[btnCallBack] down forbid")
                return
            }
            if (this.m_chipOk) {
                log("[btnCallBack] already chip forbid1")
                return
            }

            this.uchoiceBtn2.active = false;
            this.choiceBtn2.active = true;
            this.m_autoX = true;
            // 打开自动下车

        } else if (tg == this.addBet) {
            if (this.isJoinGame()) {
                return
            }

            if (this.m_btnStatus == 1) {
                log("[btnCallBack] add forbid")
                return
            }
            if (this.m_chipOk) {
                log("[btnCallBack] add forbid1")
                return
            }

            this.m_currentChip += 1;
            if (this.m_currentChip > this.m_baseScript.m_MyScore) {
                this.m_currentChip = this.m_baseScript.m_MyScore;
            }

            this.setCurrentChips(this.m_currentChip)

        } else if (tg == this.reduceBet) {
            if (this.isJoinGame()) {
                return
            }

            if (this.m_btnStatus == 1) {
                log("[btnCallBack] reduce forbid")
                return
            }

            if (this.m_chipOk) {
                log("[btnCallBack] reduce forbid1")
                return
            }

            this.m_currentChip -= 1;
            if (this.m_currentChip < this.m_baseScript.miniBet) {
                this.m_currentChip = this.m_baseScript.miniBet;
            }
            this.setCurrentChips(this.m_currentChip)

        }
    }

    // 按钮状态  
    // 下注 0 
    // 禁止下注 1 
    // 下车 2 
    //  取消下注 3
    // APUESTA  下注  未下注 一直是这个状态
    // ESPERA  禁止下注 等待开始
    // RECOGER 下车  中奖分数
    // CANCELAR
    public m_btnStatus = 0;
    updateBtnStatus(status = 0) {
        let btnText = this.btnChip.getChildByName("text")
        this.m_btnStatus = status;
        if(status == 1){
            this.textChange(this.textLa1, 1)
            this.textChange(this.textLa2, 1)
        }else{
            this.textChange(this.textLa1, 0)
            if(status == 0 ){
                this.textChange(this.textLa2, 0)
            }else{
                this.textChange(this.textLa2, 1)
            }
        }
        switch (status) {
            case 0:
                {
                    this.btnChip.getComponent(Sprite).color = color("FFFFFF")
                    btnText.getComponent(Label).string = "APUESTA"
                    btnText.getComponent(Label).color = color("AD5725")
                    this.btnChip.getComponent(Sprite).customMaterial = builtinResMgr.get("ui-sprite-material")
                    break;
                }

            case 1:
                {
                    btnText.getComponent(Label).color = color("AD5725")
                    this.btnChip.getComponent(Sprite).color = color("FFFFFF")
                    btnText.getComponent(Label).string = "ESPERA"
                    this.btnChip.getComponent(Sprite).customMaterial = builtinResMgr.get("ui-sprite-gray-material")
                    
                    break;
                }
            case 2:
                {
                    btnText.getComponent(Label).color = color("FFFFFF")
                    this.btnChip.getComponent(Sprite).color = color("00FF00")
                    btnText.getComponent(Label).string = "RECOGER"
                    this.btnChip.getComponent(Sprite).customMaterial = builtinResMgr.get("ui-sprite-material")
                    break;
                }
            case 3:
                {
                    // #FF0000
                    btnText.getComponent(Label).color = color("FFFFFF")
                    this.btnChip.getComponent(Sprite).color = color("FF0000")
                    btnText.getComponent(Label).string = "CANCELAR"
                    this.btnChip.getComponent(Sprite).customMaterial = builtinResMgr.get("ui-sprite-material")
                    break;
                }
            default:
                break;
        }
    }

    setBtnText(xinfo = 1) {
        if (this.m_btnStatus == 2) {
            let btnText = this.btnChip.getChildByName("text")
            let rets = (xinfo * this.m_currentChip).toFixed(2)
            btnText.getComponent(Label).string = `RECOGER(${rets})`
        }
    }

    setBtnText1(m_score) {
        if (this.m_btnStatus == 2) {
            let btnText = this.btnChip.getChildByName("text")
            btnText.getComponent(Label).string = `RECOGER(${m_score})`
        }
    }

    btnCallBack1(event) {
        // test
        // this.m_baseScript.CRASHMap.openSchedule(2000)
        // return
        let tg = event.target
        if (!tg.getComponent(Button).interactable) {
            log("[btnCallBack1] cannot click")
            return
        }
        this.m_CRASHAudioManager.playButton();
        switch (this.m_btnStatus) {
            case 0:
                {
                    if (this.m_currentChip <= 0) {
                        this.setCurrentChips(this.m_baseScript.miniBet)
                        return
                    }
                    if (this.m_baseScript.m_MyScoreTmp < this.m_baseScript.miniBet
                        || this.m_baseScript.miniBet > this.m_currentChip
                        || this.m_currentChip > this.m_baseScript.m_MyScoreTmp) {
                        // 充值了
                        log("[btnCallBack1] this.m_baseScript.m_MyScoreTmp", this.m_baseScript.m_MyScoreTmp)
                        log("[btnCallBack1] this.m_baseScript.m_MyScore", this.m_baseScript.m_MyScore)
                        log("[btnCallBack1] this.m_baseScript.m_currentChip", this.m_currentChip)
                        CrashEventManager.instance.postMsg("CRASH_SHOW_SHOP")
                        this.m_autoChips = false;
                        this.uchoiceBtn1.active = true;
                        this.choiceBtn1.active = false;
                        return
                    }

                    if (!this.m_baseScript.serverCanBet) {
                        log("[btnCallBack1] serverCanBet already chip")
                        return
                    }
                    if (this.m_chipOk) {
                        // 已经下注了
                        log("[btnCallBack1] alread chip")
                        return
                    }
                    // 可下注 todo 如果游戏未开始 可以取消下注 无法点击 等server back 

                    if (!this.isJoinGame()) {
                        // 可以取消
                        // 倒计时之前了 无法取消
                        if (this.m_baseScript.m_gameCount) {
                            this.updateBtnStatus(1);
                        } else {
                            this.updateBtnStatus(3);
                        }

                    } else {
                        this.updateBtnStatus(1);
                    }
                    let autoScale = 0
                    if (this.m_autoX) {
                        autoScale = this.m_currentX;
                    }
                    // 避免多少send msg
                    log("[btnCallBack1] autoScale", autoScale)
                    tg.getComponent(Button).interactable = false;
                    // 默认成功
                    this.m_baseScript.m_MyScoreTmp -= this.m_currentChip;
                    CrashSocketManager.instance.sendChipToJoinGame(this.m_currentChip, this.m_btnType, autoScale);
                    break;
                }
            case 1:
                {
                    // 无法点击

                    break;
                }
            case 2:
                {
                    // 跳车
                    // 下车 todo need msg
                    // this.updateBtnStatus(0);

                    if (this.isJoinGame()) {
                        tg.getComponent(Button).interactable = false;
                        CrashSocketManager.instance.sendJumpRocket(this.m_btnType)
                    } else {
                        log("[btnCallBack1] not join game ")
                    }
                    break;
                }
            case 3:
                {
                    // 取消下注
                    this.updateBtnStatus(0)
                    this.m_baseScript.m_MyScoreTmp += this.m_currentChip;
                    CrashSocketManager.instance.sendCancelChip(this.m_btnType)
                    this.m_chipOk = false;
                    break;
                }
            default:
                break;
        }
    }

    activeChipBtn() {
        this.btnChip.getComponent(Button).interactable = true;
    }
    setBtnType(btype = 1) {
        this.m_btnType = btype;
    }

    isJoinGame() {
        return this.m_baseScript.m_joinCurGame[this.m_btnType - 1]
    }
    // update(deltaTime: number) {

    // }
}


