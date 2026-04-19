class Start extends Scene {
    create() {
        this.engine.setTitle(this.engine.storyData.Title); 
        this.engine.addChoice("Begin the story");
    }

    handleChoice() {
        this.engine.gotoScene(Location, this.engine.storyData['InitialLocation']);
    }
}

class Location extends Scene {
    create(key) {
        let locationData = this.engine.storyData.Locations[key]; 
        this.engine.show(locationData.Body);
        
        if(locationData.Choices && locationData.Choices.length > 0) { 
            for(let choice of locationData.Choices) { 
                //checks for which scene to show depending on whether you have the key (wallet)
                if(choice.Key == "wallet" && !this.engine.hasWallet){
                    continue;
                }
                if(choice.Key == false && this.engine.hasWallet){
                    continue;
                }
                this.engine.addChoice(choice.Text, choice); //prints out each choice in the location
                //have an if statement checking if one of the choices is true
            }
        } else {
            this.engine.addChoice("The end.")
        }
    }

    handleChoice(choice) {
        if(choice) {
            this.engine.show("&gt; "+choice.Text);
            let checkLocationData = this.engine.storyData.Locations[choice.Target];
            if(checkLocationData.Mechanism){//checks if the location has a mechanism
                this.engine.gotoScene(StupidDog, choice.Target)//goes to scene with stupid dog
            } else{
                this.engine.gotoScene(Location, choice.Target);
            }
            if(choice?.wallet == true){
                this.engine.hasWallet = true;
            }
        } else {
            this.engine.gotoScene(End);
        }
    }
}

//made a custom Scene for the Location-specific interactive mechanism
class StupidDog extends Location{
    create(key){
        super.create(key);
        let locationData = this.engine.storyData.Locations[key];
        let roverCheck = locationData?.Mechanism;
        let mechText = "Interact with the stupid-looking dog (plushie)?";
        if(roverCheck){
            this.engine.addChoice(mechText, {Text: "Touch it", Target: "Touched Rover", MechCheck: true});
        }
    }
    
    handleChoice(choice){
        if(choice?.MechCheck == true){
            this.engine.show("You pick up the doggy...");
            this.engine.gotoScene(Location, choice.Target);
        } 
        else{
            super.handleChoice(choice);
        }
    }
    
}


class End extends Scene {
    create() {
        this.engine.show("<hr>");
        this.engine.show(this.engine.storyData.Credits);
    }
}

Engine.load(Start, 'myStory.json');