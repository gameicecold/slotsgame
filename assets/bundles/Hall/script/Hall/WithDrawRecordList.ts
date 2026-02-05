import { _decorator, Component, instantiate, Label, Node, ScrollView, v3 } from 'cc';
import GameTool from 'db://assets/Script/Game/GameTool';
import { GlobalUserItem } from 'db://assets/Script/Model/GlobalUserItem';
import { RecordItem } from './RecordItem';
import { HallHttpDataMgr } from '../External/HallDataMgr';
import { GlobalLanText } from 'db://assets/Script/Lan/GlobalLanText';
const { ccclass, property } = _decorator;

@ccclass('WithDrawRecordList')
export class WithDrawRecordList extends Component {

    @property(Node)
    closeBtn:Node = null;

    @property(ScrollView)
    recordView:ScrollView = null;

    @property(Node)
    recordItem:Node = null;

    @property(Label)
    totalAmount:Label = null;

    @property(Label)
    ttlb1:Label = null
    @property(Label)
    ttlb2:Label = null
    @property(Label)
    ttlb3:Label = null
    @property(Label)
    ttlb4:Label = null

    @property(Label)
    ttlb5:Label = null


    public _withdrawInfo = null;
    start() {
        this.closeBtn.on(Node.EventType.TOUCH_END, this.onBtnCallBack, this);

        this._withdrawInfo = HallHttpDataMgr.getInstance().withdrawInfo
        
        this.totalAmount.string = GlobalUserItem.getCurrentTagStr() + GameTool.getGoldText(Number(this._withdrawInfo.historyBalance))
        // 设置列表
        let list = this._withdrawInfo.bills;

        for(let i=0; i<list.length; i++)
            {
                let pItem = instantiate(this.recordItem);
                pItem.active = true;
                pItem.setPosition(v3(0, 0, 0))
                this.recordView.content.addChild(pItem);
                pItem.getComponent(RecordItem).initRecord(list[i]);
            }

        this.ttlb1.string = GlobalLanText.getStr("recordTStr1")
        this.ttlb2.string = GlobalLanText.getStr("recordTStr2")
        this.ttlb3.string = GlobalLanText.getStr("recordTStr3")
        this.ttlb4.string = GlobalLanText.getStr("recordTStr4")

        this.ttlb5.string = GlobalLanText.getStr("recordTStr5")

    }

    // update(deltaTime: number) {
        
    // }

    onBtnCallBack(event){
        let tg = event.target
        if(tg == this.closeBtn){
            this.node.removeFromParent()
        }
    }
}


