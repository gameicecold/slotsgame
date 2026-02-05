import { _decorator, Component, SpriteFrame, Node, EditBox, ScrollView, Button, Label, instantiate, tween, UITransform, v3, color, sp, isValid, log, Sprite, builtinResMgr } from 'cc';
import { CRASHBase } from './CRASHBase';
import { GlobalUserItem } from '../../../Script/Model/GlobalUserItem';
import GameTool from '../../../Script/Game/GameTool';
const { ccclass, property } = _decorator;

@ccclass('CRASHScrollView')
export class CRASHScrollView extends Component {
    @property(SpriteFrame)
    public itemBG1: SpriteFrame = null;
    @property(SpriteFrame)
    public itemBG2: SpriteFrame = null;

    @property(Node)
    public historyItemPre: Node = null;

    public baseScript: CRASHBase = null;
    public item1: Node = null;
    public item2: Node = null;
    public item3: Node = null
    public item4 = null
    public item5 = null
    public contet1: Node = null
    public contet2 = null
    public content_histroy: Node = null
    public editBox = null
    public chatView = null
    public button_sendChat = null
    public label_coldTime = null


    public m_color = [];
    public m_resultX = []

    onLoad() {
        this.baseScript = this.node.getComponent(CRASHBase);
        this.item1 = this.node.getChildByPath("layer_scroll/item1");
        this.item2 = this.node.getChildByPath("layer_scroll/item2");
        this.item3 = this.node.getChildByPath("layer_scroll/item3");
        this.item4 = this.node.getChildByPath("layer_scroll/item4");
        this.item5 = this.node.getChildByPath("layer_scroll/item5");
        this.contet1 = this.node.getChildByPath("layer_scroll/scrollView_chip/view/content");
        this.contet2 = this.node.getChildByPath("layer_scroll/scrollView_chat/view/content");
        this.content_histroy = this.node.getChildByPath("layer_scroll/content_histroy");
        this.editBox = this.node.getChildByPath("layer_scroll/scrollView_chat/EditBox").getComponent(EditBox);
        this.chatView = this.node.getChildByPath("layer_scroll/scrollView_chat").getComponent(ScrollView);
        this.button_sendChat = this.node.getChildByPath("layer_scroll/scrollView_chat/button_sendChat").getComponent(Button);
        this.label_coldTime = this.node.getChildByPath("layer_scroll/scrollView_chat/label_coldTime").getComponent(Label);
        this.m_color = [];
        this.reset();
    }

    public dataMap = {}
    reset() {
        this.dataMap = {};
        this.contet1.destroyAllChildren();
        // this.contet1.removeAllChildren()
    }

    initHistory(record: any) {
        return
        // 跳车了 而且下注了
        // if (this.baseScript.isJunp && this.baseScript.isBet) {
        //     this.m_color.unshift("#32b470");
        // } else if (!this.baseScript.isJunp && this.baseScript.isBet) {
        //     // 没跳车 下注了
        //     this.m_color.unshift("#de3c3c");
        // } else {
        //     this.m_color.unshift("#32b470");
        // }

        // for (let i = 0; i < this.content_histroy.children.length; i += 1) {
        //     let data = record[i];
        //     let node: Node = this.content_histroy.children[i];
        //     let color1 = this.m_color[i];
        //     node.children[0].getComponent(Label).color = color1 ? color(color1) : color("#32b470");
        //     if (data) {
        //         node.active = true;
        //         // node.setChildString("label_mult", data + "x");
        //         node.getChildByName("label_mult").getComponent(Label).string = data.toFixed(2) + "x"
        //     } else {
        //         node.active = false;
        //     }
        // }
    }

    initHistoryNew() {
        if (this.m_resultX.length <= 0) {
            log("[initHistoryNew] not found history")
            return
        }
        this.content_histroy.removeAllChildren()

        for (let index = 0; index < this.m_resultX.length; index++) {
            let xs = this.m_resultX[index];
            if (Number(xs) != 0 && index < 7) {
                // let cl = this.m_color[index] ? color(this.m_color[index]) : color("#32b470")
                // let cl = color("FFFFFF")
                let tItem = instantiate(this.historyItemPre)
                tItem.position = v3(0, 0, 0)
                tItem.active = true
                this.content_histroy.addChild(tItem);
                let strM = index == 0 ? "ui-sprite-material" : "ui-sprite-gray-material"
                tItem.getChildByName("btn_blue").getComponent(Sprite).customMaterial = builtinResMgr.get(strM)
                let lb = tItem.getChildByName("label_mult")
                // lb.getComponent(Label).color = cl;
                lb.getComponent(Label).string = Number(xs).toFixed(2) + "x";
            }
        }
    }

    addDataToMap(data: any, node: any) {
        let name = data.name;
        let mult = data.mult ? data.mult : "";
        let score = data.score;
        let dwGameId = data.dwGameId
        this.dataMap[dwGameId] = {
            mult: mult,
            score: score,
            node: node,
            nickName: name,
        };
    }

    createNode(data: any, useAnim = false) {
        let node = instantiate(this.item1);
        this.addDataToMap(data, node);
        node.parent = this.contet1;
        node.active = true;
        if (useAnim) {
            // node.x = node.getComponent(UITransform).width;
            node.position = v3(node.getComponent(UITransform).width, node.position.y)

            tween(node)
                .to(0.8, { position: v3(0, node.position.y) }, { easing: 'sineOut' })
                .start();
        } else {
            // node.x = 0;
            node.position = v3(0, node.position.y)
        }
        this.reSort();
    }

    reSort() {
        // let myselfNickName = this.baseScript.myselfPlayer.getNickName();
        let myselfNickName = GlobalUserItem.szNickName
        let myGameid = GlobalUserItem.dwGameID + "";
        let keys = Object.keys(this.dataMap);
        keys.sort((key1, key2) => {
            let mult1 = this.dataMap[key1].mult ? this.dataMap[key1].mult : 0.0000001;
            let mult2 = this.dataMap[key2].mult ? this.dataMap[key2].mult : 0.0000001;
            let score1 = this.dataMap[key1].score * mult1;
            let score2 = this.dataMap[key2].score * mult2;
            if (key1 == myGameid) {
                score1 = Infinity;
            } else if (key2 == myGameid) {
                score2 = Infinity;
            }
            return score2 - score1;
        })
        for (let i = 0; i < keys.length; i += 1) {
            // gid
            let name = keys[i];
            // let name2 = keys[i];
            let mult = this.dataMap[name].mult;
            let score = this.dataMap[name].score;
            let node: Node = this.dataMap[name].node;
            let nName = this.dataMap[name].nickName
            // node.zIndex = i;
            node.setSiblingIndex(i)
            if (name == myGameid) {
                node.getChildByName("label_name").getComponent(Label).color = color(255, 204, 0, 255);
            } else {
                node.getChildByName("label_name").getComponent(Label).color = color(198, 201, 255, 255);
            }
            // if (name2.length > 6) {
            //     name2 = name2.slice(0, 6);
            //     name2 += "...";
            // }
            GameTool.setNameLimit(nName, node.getChildByName("label_name").getComponent(Label), 6)
            let tsp: SpriteFrame = (i + 1) % 2 == 1 ? this.itemBG1 : this.itemBG2
            // node.setChildSpriteFrame("sprite_bg", (i + 1) % 2 == 1 ? this.itemBG1 : this.itemBG2);
            node.getChildByName("sprite_bg").getComponent(Sprite).spriteFrame = tsp;
            // node.setChildString("label_name", name2);
            // node.getChildByName("label_name").getComponent(Label).string = name2
            // node.setChildString("label_mult", mult ? mult + "x" : "");
            node.getChildByName("label_mult").getComponent(Label).string = mult ? mult + "x" : ""
            // node.setChildString("label_score", "R$ " + parseFloat((score * (mult ? mult : 1)).toFixed(5)));
            node.getChildByName("label_score").getComponent(Label).string = "R$ " + parseFloat((score * (mult ? mult : 1)).toFixed(5))
        }
    }

    refreshJump(playerData: any, bool: any) {
        let dgid = playerData.dwGameId;
        let mult = this.dataMap[dgid].mult = this.baseScript.json[playerData.jumpID].multiplier / 100;
        this.reSort();
        bool && this.lightNode(this.dataMap[dgid].node);
        return parseFloat((this.dataMap[dgid].score * mult).toFixed(5));
    }

    lightNode(parent: any) {
        let node = instantiate(this.item5);
        node.parent = parent;
        node.active = true;
        node.position = v3(0, 0, 0);
        node.getComponent(sp.Skeleton).setCompleteListener(() => {
            node && node.destroy();
        })
        node.getComponent(sp.Skeleton).setAnimation(0, "a1", false);
    }

    creatChatNode(headID: any, str: any, bool: any) {
        let node = instantiate(bool ? this.item3 : this.item2);
        let box = node.getChildByName("box");
        let label = node.getChildByName("label_chat").getComponent(Label);
        label.string = str;
        // label._forceUpdateRenderData(true);
        label.updateRenderData(true)
        node.parent = this.contet2;
        node.active = true;
        // node.x = 0;
        node.position = v3(0, node.position.y)
        box.getComponent(UITransform).height = label.node.getComponent(UITransform).height + 10;
        // label.node.y = -15;
        label.node.position = v3(label.node.position.x, -15)
        // todo
        log("[creatChatNode] headID todo", headID)
        // node.setChildSpriteFrame("head", vv.globalUserInfo.getHeadSpriteFrameByFaceID(headID));

        if (box.getComponent(UITransform).height > node.getComponent(UITransform).height) {
            node.getComponent(UITransform).height = box.getComponent(UITransform).height + 14;
        }
        this.chatView.scrollToBottom(0.2);
        if (this.chatView.node.active) {
            // node.x = bool ? 183.5 : -183.5;
            let posX = bool ? 183.5 : -183.5;
            node.position = v3(posX, node.position.y)
            tween(node)
                .to(0.5, { position: v3(0, node.position.y) }, { easing: 'sineOut' })
                .start();
        }
        if (bool) {
            let time = 4;
            this.editBox.string = "";
            this.label_coldTime.node.active = true;
            this.label_coldTime.string = "(5s)";
            this.button_sendChat.interactable = false;
            let ID = setInterval(() => {
                if (!isValid(this.node)) {
                    clearInterval(ID);
                    return;
                }
                this.label_coldTime.string = "(" + time + "s)";
                if (time <= 0) {
                    this.button_sendChat.interactable = true;
                    this.label_coldTime.node.active = false;
                    clearInterval(ID);
                }
                time -= 1;
            }, 1000);
        }
    }

}