import { _decorator, Component, Label } from 'cc';
const {ccclass, property} = _decorator;

@ccclass('Announcement')

export class Announcement extends Component {

    @property(Label)
    lab_content: Label = null;

    // LIFE-CYCLE CALLBACKS:
    // onLoad () {}
    start () {
        
    }

    onClickClose(){
        this.node.removeFromParent();
    }

    setSystemTxt(txt:string){
        this.lab_content.string = txt;
    }
    // update (dt) {}
}
