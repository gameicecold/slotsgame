// // Learn TypeScript:
// //  - https://docs.cocos.com/creator/manual/en/scripting/typescript.html
// // Learn Attribute:
// //  - https://docs.cocos.com/creator/manual/en/scripting/reference/attributes.html
// // Learn life-cycle callbacks:
// //  - https://docs.cocos.com/creator/manual/en/scripting/life-cycle-callbacks.html

import { _decorator, Component, instantiate, Label, Node, ScrollView } from 'cc';
const {ccclass, property} = _decorator;

import { AudioPlay } from "../../../../../Script/External/AudioPlay";
import { FreeShareItem } from "../FreeShareItem";
import { GlobalLanText } from "../../../../../Script/Lan/GlobalLanText";
@ccclass('FreeCashInviteList')
export default class FreeCashInviteList extends Component {

    @property(Label)
    TipLb: Label = null;

    @property(Node)
    closeBtn: Node = null;

    @property(Node)
    listItem:Node = null

    @property(ScrollView)
    centerList:ScrollView = null;

    @property(Label)
    lbBftitle: Label []= [];
    // LIFE-CYCLE CALLBACKS:

    // onLoad () {}

    start () {
        this.TipLb.string = GlobalLanText.getStr("freeCashInviteList_uiStr5")
        this.lbBftitle.forEach((ele,index)=>{
            ele.string = GlobalLanText.getStr("freeCashInviteList_uiStr"+index)
        })
        this.closeBtn.on(Node.EventType.TOUCH_END, this.btnCallBack, this);
    }

    // update (dt) {}
    btnCallBack(event){
        let tg = event.target
        if(tg == this.closeBtn){
            AudioPlay.getInstance().playWindowSound(0);

            this.node.active = false;
        }
    }

    initListData(data){
        this.TipLb.node.active = data.pddList.length <= 0;

        var listNode = this.centerList.content;
        for (let index = 0; index < listNode.children.length; index++) {
            listNode.children[index].active = false
        }

        for (let index = 0; index < data.pddList.length; index++) {
            const element = data.pddList[index];
            let item = null
            if(listNode.children[index]){
                item = listNode.children[index]
                item.active = true;
            }else{
                item = instantiate(this.listItem)
                item.active = true;
                listNode.addChild(item)
            }
            item.getComponent(FreeShareItem).initData(element)
        }
    }
}
