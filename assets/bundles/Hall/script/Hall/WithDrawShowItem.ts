import { _decorator, Component, Label, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('WithDrawShowItem')
export class WithDrawShowItem extends Component {

    @property(Label)
    lb1 : Label = null

    @property(Label)
    lb2 : Label = null

    @property(Label)
    lb3 : Label = null

    start() {

    }

    update(deltaTime: number) {
        
    }

    setItemInfo(str1, str2, str3){
        this.lb1.string = str3
        this.lb2.string = str2
        this.lb3.string = str1

    }
}


