import { _decorator, color, Component, Graphics, instantiate, Label, log, Node, SpriteFrame, Tween, tween, UIOpacity, v3, Vec3 } from 'cc';
import { CRASHBase } from './CRASHBase';
import { GlobalUserItem } from '../../../Script/Model/GlobalUserItem';
import GameTool from '../../../Script/Game/GameTool';
import { HeadSprite } from '../../../Script/External/HeadSprite';
import { CRASHConfig } from './CRASHProto';
const { ccclass, property } = _decorator;

const GAP_MAX_TIME = 4

@ccclass('CRASHMap')
export class CRASHMap extends Component {
    @property(Label)
    public rateLabel: Label = null;
    @property(Label)
    public getScoreLabel: Label = null;
    @property(Node)
    public rocket: Node = null;
    @property(Node)
    public dotX: Node = null;
    @property(Node)
    public dotY: Node = null;
    @property(Node)
    public jumpNode: Node = null;
    @property([SpriteFrame])
    public headSprite: Array<SpriteFrame> = [];


    onLoad() {
        this.initMapData();
        this.initData();
        this.initFunc();
    }

    start() {
        // test
        if (CRASHConfig.IS_OPEN_TEST) {
            this.rocket.active = true;
            this.openSchedule(0);
        }
    }

    public stageX = 0;
    public stageY = 0;
    public jumpID = 1;
    public scale = v3(1, 1, 1);
    public scale2 = v3(1, 1, 1);
    public maxRate = 0;
    public jumpNum = 1;
    public jumpMap = {};
    public graphics: Graphics = null
    public touches: Array<Vec3> = [];
    public lineX: Node = null
    public lineY: Node = null
    public jump: Node = null
    public baseScript: CRASHBase = null
    public m_curX = 1.01

    public m_gameEndX = 0;
    reset() {
        this.stageX = 0;
        this.stageY = 0;
        this.jumpID = 1;
        this.scale = v3(1, 1, 1);
        this.scale2 = v3(1, 1, 1);
        this.maxRate = 0;
        this.jumpNum = 1;
        this.jumpMap = {};
        this.graphics.clear();
        this.touches = [v3(0, 0)];
        this.m_curX = 1.01;

        // this.updateLabel1(this.m_curX)
        this.rateLabel.string = ""

        this.lineX.destroyAllChildren();
        this.lineY.destroyAllChildren();
        this.jump.destroyAllChildren();
        this.initDotX();
        this.initDotY();
        this.initMapData();
    }

    public m_dt = 0;
    public m_dtFunc = null;
    openSchedule(time = 0) {
        let m_color = [null, color("#DC2A09"), color("#50FD8D"), null, color("#3A9EEC"), null, color("#FCF695")][this.baseScript.randomRocket];
        this.graphics.strokeColor = m_color;
        this.closeSchedule();

        // test
        // time = 2000;
        // log("[openSchedule] time", time);
        if (time != 0) {
            this.reConnetMap(time);
        }
        this.m_dt = time / 1000;
        this.m_dtFunc = (dt) => {
            this.updateTime(dt);
            this.updateDotX();
            // this.updateDotY();
            // this.updateJumpNode();
        }
        //
        // this.schedule(this.m_dtFunc, 1 / 60);
        this.schedule(this.m_dtFunc, .1);
        // this.schedule(this.m_dtFunc);
        this.startXAni()
    }

    closeSchedule() {
        this.m_dtFunc && this.unschedule(this.m_dtFunc);
    }

    public m_isConnect = false;
    reConnetMap(time: any) {
        let dt = 0;
        this.m_isConnect = true;
        while (dt < time) {
            if (time - dt < 100) {
                dt = time;
            } else {
                dt += 100;
            }
            let rate = Math.pow(Math.pow(200 / 91, 1 / 750), dt / 20) * 91;
            this.m_curX = Number((rate / 100).toFixed(2));
            this.controlRocket(rate, dt, false);
        }

        log("[reConnetMap] this.m_curX", this.m_curX)
    }

    public maxWidth = 0;
    public maxHeight = 0;
    public widthBox = 0;
    public heightBox = 0;
    public keysX = [];
    public DOTConfigX = {};
    public DOTConfigY = {};
    public keysY = [];
    public layer_removeX: Node = null
    public layer_removeY: Node = null;

    initData() {
        this.baseScript = this.node.parent.parent.getComponent(CRASHBase);
        this.touches = [v3(0, 0)];
        // this.graphics = this.node.addComponent(Graphics);
        this.graphics = this.node.getComponent(Graphics);
        this.graphics.lineWidth = 7;
        this.m_dt = 0;
        // this.msgID = 0;
        // this.maxWidth = 880;
        this.maxWidth = 800;
        // this.maxWidth = 300;
        // this.maxHeight = 557;
        this.maxHeight = 400;
        this.widthBox = this.maxWidth / 8000;
        this.heightBox = this.maxHeight / 272;
        this.stageX = 0;
        this.stageY = 0;
        this.keysX = Object.keys(this.DOTConfigX);
        this.keysY = Object.keys(this.DOTConfigY);
        this.lineX = this.node.getChildByName("lineX");
        this.lineY = this.node.getChildByName("lineY");
        this.layer_removeX = this.node.getChildByName("layer_removeX");
        this.layer_removeY = this.node.getChildByName("layer_removeY");
        this.jump = this.node.getChildByName("jump");
        this.jumpID = 1;
        this.scale = v3(1, 1, 1);
        this.maxRate = 0;
        this.jumpNum = 1;
        this.scale2 = v3(1, 1, 1);
        this.jumpMap = {};
    }

    initFunc() {
        this.initDotX();
        this.initDotY();
    }

    initMapData() {
        this.DOTConfigX = {
            "0_20": {
                space: 1,
                dotNow: 0,
                dotLimit: 20
            }, "20_50": {
                space: 5,
                dotNow: 0,
                dotLimit: 6
            }, "50_100": {
                space: 10,
                dotNow: 0,
                dotLimit: 5
            }, "100_300": {
                space: 50,
                dotNow: 0,
                dotLimit: 4
            }
        }
        this.DOTConfigY = {
            "1_5": {
                space: 0.5,
                dotNow: 0,
                dotLimit: 8,
            }, "5_10": {
                space: 1,
                dotNow: 0,
                dotLimit: 5,
            }, "10_20": {
                space: 2,
                dotNow: 0,
                dotLimit: 5,
            }, "20_50": {
                space: 5,
                dotNow: 0,
                dotLimit: 6,
            }, "50_100": {
                space: 10,
                dotNow: 0,
                dotLimit: 5,
            }, "100_300": {
                space: 20,
                dotNow: 0,
                dotLimit: 10,
            }
        }
    }

    addjumpNode(playerData: any, useAnim: any) {
        // let name2 = playerData.name;
        // if (name2.length > 6) {
        //     name2 = name2.slice(0, 6);
        //     name2 += "...";
        // }

        let jumpNode = instantiate(this.jumpNode);
        // todo
        // jumpNode.setChildSpriteFrame("sprite_head", playerData.headID ? this.headSprite[playerData.headID] : vv.globalUserInfo.getHeadSpriteFrameByFaceID(""));
        let uItem = { dwUserID: 0, dwCustomID: 0, wFaceID: playerData["headID"] }
        HeadSprite.showHeadImg(jumpNode.getChildByName("sprite_head"), uItem, true)
        // jumpNode.setChildString("label_score", "+R$" + playerData.score);
        jumpNode.getChildByName("label_score").getComponent(Label).string = "+R$" + playerData.score
        GameTool.setNameLimit(playerData.name, jumpNode.getChildByName("label_name").getComponent(Label), 6)
        // jumpNode.setChildString("label_name", name2);
        // jumpNode.getChildByName("label_name").getComponent(Label).string = name2

        // todo
        if (playerData.dwGameId == GlobalUserItem.dwGameID) {
            jumpNode.getChildByName("label_name").getComponent(Label).color = color(255, 204, 0, 255);
        } else {
            jumpNode.getChildByName("label_name").getComponent(Label).color = color(198, 201, 255, 255);
        }
        if (this.jumpNum % 2 == 0) {
            let posY = jumpNode.getChildByName("label_name").position.y * -1;
            jumpNode.getChildByName("label_name").position = v3(jumpNode.getChildByName("label_name").position.x, posY)
            // jumpNode.getChildByName("label_name").y *= -1;
            let posY1 = jumpNode.getChildByName("label_score").position.y * -1;
            // jumpNode.getChildByName("label_score").y *= -1;
            jumpNode.getChildByName("label_score").position = v3(jumpNode.getChildByName("label_score").position.x, posY1)
        }
        this.jumpNum += 1;
        let data = this.baseScript.json[playerData.jumpID];
        this.jumpMap[playerData.dwGameId] = {
            headID: playerData.headID,

            mult: data.multiplier,
            name: playerData.name,

            width: data.time * 20 * this.widthBox,
            height: (data.multiplier - 91) * this.heightBox,
            jumpNode: jumpNode,
        }
        let jumpData = this.jumpMap[playerData.dwGameId];
        jumpNode.active = true;
        jumpNode.parent = this.jump;
        if (useAnim) {
            jumpNode.scale = v3(0, 0, 0);
            tween(jumpNode)
                .to(0.4, { scale: v3(1, 1, 1) }, { easing: "elasticInOut" })
                .start();
        }
        let posY = this.maxRate ? this.scale2.y * (jumpData.mult - 91) : this.scale.y * jumpData.height;
        jumpNode.position = v3(this.scale.y * jumpData.width, posY);
    }
    // 只添加自己的jump node
    addjumpNode1(jumpScore: number, jumpX: number = 1) {
        let jumpNode = instantiate(this.jumpNode);
        HeadSprite.showHeadImg(jumpNode.getChildByName("sprite_head"), GlobalUserItem, true)
        jumpNode.getChildByName("label_score").getComponent(Label).string = "+R$" + jumpScore
        GameTool.setNameLimit(GlobalUserItem.szNickName, jumpNode.getChildByName("label_name").getComponent(Label), 6)
        jumpNode.getChildByName("label_name").getComponent(Label).color = color(255, 204, 0, 255);

        // get 倍数
        let jumpX100 = Number(jumpX * 100).toFixed(0);
        let tmpDt = { multiplier: jumpX100, time: 0 }
        for (let index = 0; index < this.baseScript.json.length; index++) {
            if (this.baseScript.json[index].multiplier == jumpX100) {
                // tmpDt = this.baseScript.json[index];
                tmpDt.time = this.baseScript.json[index].time;
                break
            }
        }

        this.jumpMap[GlobalUserItem.dwGameID] = {
            mult: tmpDt.multiplier,
            width: tmpDt.time * 20 * this.widthBox,
            height: (Number(tmpDt.multiplier) - 91) * this.heightBox,
            jumpNode: jumpNode,
        }
        let jumpData = this.jumpMap[GlobalUserItem.dwGameID];
        jumpNode.active = true;
        jumpNode.parent = this.jump;
        jumpNode.scale = v3(0, 0, 0);
        tween(jumpNode)
            .to(0.4, { scale: v3(1, 1, 1) }, { easing: "elasticInOut" })
            .start();

        let posY = this.maxRate ? this.scale2.y * (jumpData.mult - 91) : this.scale.y * jumpData.height;
        jumpNode.position = v3(this.scale.y * jumpData.width, posY);

    }

    initDotX() {
        for (let i = 0; i < 9; i += 1) {
            let position = v3(this.maxWidth / 4 * (i + 1), 20);
            this.createDOTX((i + 1), position);
            this.DOTConfigX["0_20"].dotNow += 1;
        }
    }

    initDotY() {
        return
        for (let i = 0; i < 8; i += 1) {
            // log("[initDotY]", (i + 1) * 0.5 * 100);
            let position = v3(10, this.heightBox * (i + 1) * 0.5 * 100);
            // log("[initDotY] position.y", position.y);
            this.createDOTY((1 + (i + 1) * 0.5), position);
            this.DOTConfigY["1_5"].dotNow += 1;
        }
    }

    createDOTX(time: any, position: any, useAnim = false) {
        let node = instantiate(this.dotX);
        node.active = true;
        node.parent = this.lineX;
        node.position = position;
        node["timeIndex"] = time;
        node["stage"] = this.stageX;
        // node.setChildString("label_time", node.timeIndex + "s");
        node.getChildByName("label_time").getComponent(Label).string = node["timeIndex"] + "s"
        if (useAnim) {
            // node.y = -20;
            node.position = v3(node.position.x, -20)
            node.getComponent(UIOpacity).opacity = 100;
            tween(node)
                .to(1, { position: v3(node.position.x, 20) }, { easing: 'expoOut' })
                .start();

            tween(node.getComponent(UIOpacity))
                .to(1, { opacity: 255 })
                .start()
        }
        return node;
    }

    createDOTY(rate: any, position: any, useAnim = false) {
        let node = instantiate(this.dotY);
        node.active = true;
        node.parent = this.lineY;
        node.position = position;
        node["rateIndex"] = rate;
        node["stage"] = this.stageY;
        // node.setChildString("label_rate", rate + "x");
        node.getChildByName("label_rate").getComponent(Label).string = rate + "x"
        if (useAnim) {
            // node.x = -20;
            node.position = v3(-20, node.position.y)
            // node.opacity = 100;
            node.getComponent(UIOpacity).opacity = 100
            tween(node)
                .to(1, { position: v3(10, node.position.y) }, { easing: 'expoOut' })
                .start();

            tween(node.getComponent(UIOpacity))
                .to(1, { opacity: 255 })
                .start()
        }
        return node;
    }

    updateDotX() {
        // log("[updateDotX] this.stageX", this.stageX)
        let key = this.keysX[this.stageX];
        if (!key) {
            log("[updateDotX] not the key");
            log("[updateDotX] this.stageX", this.stageX)
            this.baseScript.autoGameEnd()
            return
        }
        let dotConfig = this.DOTConfigX[key];
        let lowerLimit = key.split("_")[0];
        let upperLimit = key.split("_")[1];
        if (this.m_dt >= lowerLimit && this.m_dt <= upperLimit) {
            while (this.m_dt > (dotConfig.dotNow + 1) * dotConfig.space) {
                let time = (dotConfig.dotNow + 1) * dotConfig.space;
                this.createDOTX(time, v3(time / this.m_dt * this.maxWidth, 20), true);
                dotConfig.dotNow += 1;
            }
        } else {
            this.stageX += 1;
            this.updateDotX();
        }
        for (let i = this.lineX.children.length - 1; i >= 0; i -= 1) {
            let node = this.lineX.children[i];
            if (node["stage"] != this.stageX) {
                node.parent = this.layer_removeX;
                tween(node)
                    .to(1, { position: v3(node.position.x, 0) }, { easing: 'expoOut' })
                    .call(() => { node.destroy(); })
                    .start();
                tween(node.getComponent(UIOpacity))
                    .to(1, { opacity: 0 })
                    .start()

            } else if (this.m_dt > 8) {
                node.position = v3(node["timeIndex"] / this.m_dt * this.maxWidth, 20);
            }
        }
    }

    updateDotY() {
        // log("[updateDotY] this.stageY", this.stageY)
        let key = this.keysY[this.stageY];
        if (!key) {
            log("[updateDotY] not the key");
            log("[updateDotY] this.stageY", this.stageY)
            this.baseScript.autoGameEnd()
            return
        }
        let dotConfig = this.DOTConfigY[key];
        let lowerLimit = key.split("_")[0];
        let upperLimit = key.split("_")[1];
        let maxRate = this.maxRate || 272 / this.scale.x;
        let maxRate2 = maxRate / 100;
        if ((maxRate2 >= lowerLimit && maxRate2 <= upperLimit) || maxRate2 <= 1) {
            while (upperLimit > (dotConfig.dotNow + 1) * dotConfig.space) {
                let rate = (dotConfig.dotNow + 1) * dotConfig.space;
                this.createDOTY(rate, v3(10, ((rate - 1) * 100) / maxRate), true);
                dotConfig.dotNow += 1;
            }
        } else {
            this.stageY += 1;
            this.updateDotY();
        }
        for (let i = this.lineY.children.length - 1; i >= 0; i -= 1) {
            let node = this.lineY.children[i];
            if (node["stage"] != this.stageY) {
                node.parent = this.layer_removeY;
                tween(node)
                    .to(1, { position: v3(30, node.position.y) }, { easing: 'expoOut' })
                    .call(() => { node.destroy(); })
                    .start();

                tween(node.getComponent(UIOpacity))
                    .to(1, { opacity: 0 })
                    .start()
            } else if (this.m_dt > 8) {
                node.position = v3(10, ((node["rateIndex"] - 1) * 100) / maxRate * this.maxHeight);
            }
        }
    }

    updateJumpNode() {
        let keys = Object.keys(this.jumpMap);
        for (let i = 0; i < keys.length; i += 1) {
            let data = this.jumpMap[keys[i]];
            let posY = this.maxRate ? this.scale2.x * (data.mult - 91) : this.scale.x * data.height;
            data.jumpNode.position = v3(this.scale.x * data.width, posY);
        }
    }

    updateTime(dt: any) {
        // log("[updateTime] this.m_dt", this.m_dt)
        // log("[updateTime] dt", dt)
        this.m_dt += dt;
        let ms1 = this.m_dt * 1000;
        if (ms1 >= 110460) {
            return;
        }
        // 100 ms 1 倍数
        let rate = Math.pow(Math.pow(200 / 91, 1 / 750), ms1 / 20) * 91;
        // this.updateLabel(rate);
        this.controlRocket(rate, ms1);
    }

    updateLabel(rate: number) {
        this.rateLabel.string = (rate / 100).toFixed(2) + "x";
        // 游戏结束的倍数
        this.m_gameEndX = Number((rate / 100).toFixed(2))
        this.baseScript.setFlyTextBtn(parseFloat((rate / 100).toFixed(2)))

        // this.baseScript.btn_mult.string = (rate / 100).toFixed(2) + "x";
        // if (this.baseScript.isBet) {
        //     // todo ?? why nickName
        //     let data = this.baseScript.CRASHScrollView.dataMap[GlobalUserItem.dwGameID];
        //     if (data && data.score && !data.mult) {
        //         let score = data.score;
        //         this.getScoreLabel.string = "+R$" + (score * rate / 100).toFixed(2);
        //     }
        // }
    }

    updateLabel1(rate: number) {
        this.rateLabel.string = (rate).toFixed(2) + "x";
        // 游戏结束的倍数
        this.m_gameEndX = Number((rate).toFixed(2))
        this.baseScript.setFlyTextBtn(parseFloat((rate).toFixed(2)))
    }

    // 间隔时间 目标倍数
    startXAni(iFirst = true, retX = 1.01) {
        log("[startXAni] this.m_curX", this.m_curX)
        let dTime = 0.1
        // 1/10 1/20 1/30
        Tween.stopAllByTarget(this.rateLabel.node)

        if (!iFirst) {
            if (this.m_curX > retX) {
                // delay
                let gapX = (this.m_curX - retX) * 3;
                if (gapX >= .5) {
                    gapX = .5;
                }
                // else if(gapX >= .5){
                //     gapX = .5
                // }

                tween(this.rateLabel.node)
                    .delay(gapX)
                    .call(() => {
                        // tween(this.rateLabel.node).repeatForever(ani1).start()
                        this.startXAni()
                    })
                    .start()

            } else {
                // fast time
                let gapTime = .1 / ((retX - this.m_curX) * 10);
                // let gapTime = 1/60
                // 3-2.99
                if (retX - this.m_curX >= 1) {
                    this.m_curX = Math.floor(this.m_curX) + .90
                } else {
                    this.m_curX = retX;
                    this.startXAni()
                    return
                }

                let resultX = retX;
                // log("[startXAni] gapTime", gapTime)
                // log("[startXAni] resultX", resultX)

                let ani1 = tween()
                    .call(() => {
                        this.updateLabel1(this.m_curX)
                        this.m_curX += 0.01;

                        if (this.m_curX >= resultX) {
                            this.startXAni();
                            return
                        }
                    })
                    .delay(gapTime)
                tween(this.rateLabel.node).repeatForever(ani1).start()

            }
            return
        }

        // 0.1 -> 0.01
        // let dtime = .1
        let ani = tween()
            .call(() => {
                this.updateLabel1(this.m_curX)
                this.m_curX += 0.01;
            })
            .delay(dTime)

        tween(this.rateLabel.node).repeatForever(ani).start()
    }

    stopXAni(rate = 0) {
        Tween.stopAllByTarget(this.rateLabel.node)

        this.updateLabel1(rate);
    }

    private m_haveMax = 0;
    private m_runSpeedX = 1
    private m_runSpeedY = 1

    private m_stage = 1;
    private m_maxTime = 8
    private m_addSpeedN = .1;
    private m_stageIndex = GAP_MAX_TIME;
    private m_inAct = false;
    private m_stageGap = 30

    // private m_drawHeigt = 400

    controlRocket(rate: any, ms: any, fillMap = true) {
        let data1 = ms * this.widthBox * this.m_runSpeedX;
        // let data2 = (rate - 91)*(rate - 91) * this.heightBox*1/(15 + rate/91);
        let data2 = (rate - 91) * (rate - 91) * this.heightBox * 1 / (15);
        // let data2 = 0;
        // if(this.m_haveMax){
        //     data2 = (rate - 91)* this.heightBox;
        // }else{
        //     data2 = (rate - 91)*(rate - 91) * this.heightBox*1/(15);
        // }
        // let data2 = (rate - 91)* this.heightBox * this.m_runSpeedY;
        // let data2 = Math.exp((rate - 91) * this.heightBox/10)
        // let data2 = Math.pow((rate - 91)*this.heightBox, 1/2);
        // let data2 = Math.pow(this.maxHeight/2 - ((rate - 91)*this.heightBox) * ((rate - 91)*this.heightBox), 1/2)
        // let data2 = (rate - 101) * this.heightBox;
        // log("[controlRocket] posx", data1)
        // log("[controlRocket] posy", data2)
        let pos = v3(data1, data2);
        pos["originalX"] = data1;
        pos["originalY"] = data2;
        pos["originalRate"] = rate;

        this.touches.push(pos);
        let touches = this.touches;
        // while (ms > this.baseScript.json[this.jumpID].time * 20) {
        //     this.jumpID += 1;
        // }
        let lastPos = touches[touches.length - 1];
        // if(lastPos["originalY"] > this.maxHeight){
        //     let sc3 = this.maxHeight / (lastPos["originalRate"] - 91);
        //     for (let index = 0; index < touches.length; index++) {
        //         // const element = array[index];
        //         touches[index].y = (touches[index]["originalRate"] - 91) * sc3;
        //     }
        // }

        if (data1 > this.maxWidth && fillMap) {
            let bool = false;
            let scale = this.maxWidth / data1;
            let scale2 = 0;
            this.scale = v3(scale, scale, scale);
            if (lastPos["originalY"] * scale > this.maxHeight) {
                bool = true;
                scale2 = this.maxHeight / (lastPos["originalRate"] - 91);
                this.scale2 = v3(scale2, scale2, scale2);
                this.maxRate = rate;
                if (this.m_haveMax == 0) {
                    this.m_haveMax = 1
                }
                this.touches.pop()
                // 涨到最高 todo
                // this.m_stage = 2

                if (this.m_stage == 1) {
                    if (this.m_stageIndex <= GAP_MAX_TIME) {
                        // stage
                        log("[controlRocket] enter1")
                        let startIndx = 0
                        for (let index = startIndx; index < this.touches.length; index++) {
                            this.touches[index].x += this.m_stageGap;
                        }
                        this.m_stage = 3

                        this.m_stageIndex = 0
                    }

                    this.m_stageIndex -= .1;

                } else {
                    if (this.m_stage == 3) {
                        if (this.m_stageIndex >= GAP_MAX_TIME) {
                            log("[controlRocket] enter2")
                            // this.m_stage = 2
                            let startIndx = 0
                            for (let index = startIndx; index < this.touches.length; index++) {
                                this.touches[index].x -= this.m_stageGap
                            }

                            this.m_stage = 1
                            this.m_stageIndex = GAP_MAX_TIME * 2;
                        }

                        this.m_stageIndex += .1;
                    }
                }


            }
            else {
                if (this.m_isConnect) {
                    this.m_isConnect = false;
                }
            }
            if (!bool) {
                for (let i = 1; i < touches.length; i += 1) {
                    touches[i].x = touches[i]["originalX"] * scale;
                    touches[i].y = touches[i]["originalY"] * scale;
                }
            } else {
                if (this.m_haveMax == 1) {
                    for (let i = 1; i < touches.length; i += 1) {
                        touches[i].x = touches[i]["originalX"] * scale;
                        if (this.m_isConnect)
                            touches[i].y = (touches[i]["originalRate"] - 91) * scale2;
                    }
                    this.m_haveMax = 2;
                }
            }

        }

        if (fillMap) {
            let pos1 = touches[touches.length - 2];
            let pos2 = touches[touches.length - 1];
            this.rocket.position = v3(pos2.x, pos2.y);
            this.rocket.angle = -(Math.atan2((pos1.y - pos2.y), (pos2.x - pos1.x)) * (180 / Math.PI) + 90);
            const MIN_POINT_DISTANCE = .2;
            this.graphics.clear();
            this.graphics.moveTo(0, 0);
            let lastIndex = 0;
            // log("[controlRocket] toches",JSON.stringify(touches));
            // log("[controlRocket] touches.length", touches.length)
            for (let i = 1, l = touches.length; i < l; i++) {
                let rv3 = v3(0, 0, 0)
                Vec3.subtract(rv3, touches[i], touches[lastIndex])
                if (rv3.length() < MIN_POINT_DISTANCE) {
                    continue;
                }

                // if (touches[i].subtract(touches[lastIndex]).length() < MIN_POINT_DISTANCE) {
                //     continue;
                // }

                if (touches[i].x < 0) {
                    continue
                }

                lastIndex = i;
                // log("[controlRocket] toches x", touches[i].x)
                // log("[controlRocket] toches y", touches[i].y)
                this.graphics.lineTo(touches[i].x, touches[i].y);

                // test
                // for (let index = 0; index < touches[i].y; index += .1) {
                //     this.graphics.lineTo(touches[i].x, index);
                // }
            }
            this.graphics.stroke();
        }
    }



}