import { _decorator, Component, Label, Node } from 'cc';
import { ExternalFun } from 'db://assets/Script/External/ExternalFun';
import GameTool from 'db://assets/Script/Game/GameTool';
import { GlobalUserItem } from 'db://assets/Script/Model/GlobalUserItem';
const { ccclass, property } = _decorator;

@ccclass('BackFromGameAct')
export class BackFromGameAct extends Component {

    @property(Node)
    panel1:Node = null;

    @property(Node)
    panel2:Node = null;

    @property(Node)
    close_btn1:Node = null;

    @property(Node)
    close_btn2:Node = null;

    @property(Node)
    go_btn1:Node = null;

    @property(Node)
    go_btn2:Node = null;

    @property(Label)
    lb2:Label = null;

    @property(Label)
    lb3:Label = null;


    start() {

        this.close_btn1.on(Node.EventType.TOUCH_END, this.onBtnCallBack, this)
        this.close_btn2.on(Node.EventType.TOUCH_END, this.onBtnCallBack, this)
        this.go_btn1.on(Node.EventType.TOUCH_END, this.onBtnCallBack, this)
        this.go_btn2.on(Node.EventType.TOUCH_END, this.onBtnCallBack, this)
        // test
        // GlobalUserItem.lUserScore = 5100.11123345;
        this.lb2.string = GlobalUserItem.getCurrentTagStr() + "500 +" + GameTool.getGoldText2(GlobalUserItem.lUserScore)

        this.lb3.string = GlobalUserItem.getCurrentTagStr() + GameTool.getGoldText2(GlobalUserItem.lUserScore)

        ExternalFun.getEventCenter().on("UPDATE_GOLD", this.onUpdataGold, this);
    }

    protected onDisable(): void {
        ExternalFun.getEventCenter().targetOff(this)
    }

    onUpdataGold(event){
        this.lb2.string = GlobalUserItem.getCurrentTagStr() + "500 +" + GameTool.getGoldText2(GlobalUserItem.lUserScore)

        this.lb3.string = GlobalUserItem.getCurrentTagStr() + GameTool.getGoldText2(GlobalUserItem.lUserScore)
    }
    onBtnCallBack(event){
        let tg = event.target;
        if(tg === this.close_btn1){
            this.node.removeFromParent()
            // this.panel1.active = false
        }else if(tg == this.close_btn2){
            // this.panel2.active = false;
            this.node.removeFromParent()
        }else if(tg == this.go_btn1){
            this.node.removeFromParent()
            ExternalFun.getEventCenter().emit("OPEN_FIRST_CHARGE", {show:true})
        }else if(tg == this.go_btn2){
            this.node.removeFromParent()
            ExternalFun.getEventCenter().emit("OPEN_FIRST_CHARGE", {show:true})
        }
    }

    setBFGType(bgt = 1){
        let istg = bgt == 1;
        this.panel1.active = istg
        this.panel2.active = !istg
    }

    update(deltaTime: number) {
        
    }
}


