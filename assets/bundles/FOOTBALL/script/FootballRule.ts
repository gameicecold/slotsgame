import { _decorator, Component } from 'cc';
const { ccclass, menu } = _decorator;

@ccclass('FootballRule')
@menu('Game/Football/Rule')
export class FootballRule extends Component {

    onClose () {
        this.node.active = false; 
    }

    show () {
        this.node.active = true; 
    }

}
