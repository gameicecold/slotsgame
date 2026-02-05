// // Learn TypeScript:
// //  - https://docs.cocos.com/creator/manual/en/scripting/typescript.html
// // Learn Attribute:
// //  - https://docs.cocos.com/creator/manual/en/scripting/reference/attributes.html
// // Learn life-cycle callbacks:
// //  - https://docs.cocos.com/creator/manual/en/scripting/life-cycle-callbacks.html

import { _decorator, Component, Node, Label } from 'cc';
const {ccclass, property} = _decorator;

@ccclass('WithBackItem')
export default class withBackItem extends Component {
   // select state
    @property(Node)
    wbi_btn1: Node | null = null;
    @property(Node)
    wbi_btn2: Node | null = null;
    @property(Label)
    textLb1:Label | null = null;
    @property(Label)
    textLb2:Label | null = null;
   // LIFE-CYCLE CALLBACKS:
   // onLoad () {}
    start () {

    }
   // select
    setSelectState(selected){
        this.wbi_btn1.active = selected;
        this.wbi_btn2.active = !selected
    }
    setText(str){
        this.textLb1.string = str;
        this.textLb2.string = str;
    }
   // update (dt) {}
}
