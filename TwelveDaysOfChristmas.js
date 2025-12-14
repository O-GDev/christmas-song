const input = require("prompt-sync")();

        let numberOfDay = Number(input("Enter the number of day: "))
        let day = "first";
        if (numberOfDay < 1 || numberOfDay > 12) {
            console.log("Enter a valid day from 1 - 12");
            return;
        }
        switch (numberOfDay){
            case 1:
                day ="first";
                break;
            case 2:
                day="second";
                break;
            case 3:
                day="third";
                break;
            case 4:
                day="fourth";
                break;
            case 5:
                day="fifth";
                break;
            case 6:
                day="sixth";
                break;
            case 7:
                day="seventh";
                break;
            case 8:
                day="eighth";
                break;
            case 9:
                day="nineth";
                break;
            case 10:
                day="tenth";
                break;
            case 11:
                day="eleventh";
                break;
            case 12:
                day="twelveth";
                break;
        }
        let verse = "";
        console.log("On the " + day + " day of christmas my true lord said to me: " );
        for(let count = numberOfDay; count>=1;count--){
          switch (count){
                case 1:
                    verse = "A Partridge in a Pear Tree";
                    break;
                case 2:
                    verse = "Two Turtle Doves";
                    break;
                case 3:
                    verse = "Three French Hens";
                    break;
                case 4:
                    verse = "Four Calling Birds";
                    break;
                case 5:
                    verse = "Five Golden Rings";
                    break;
                case 6:
                    verse = "Six Geese a-Laying";
                    break;
                case 7:
                    verse = "Seven Swans a-Swimming";
                    break;
                case 8:
                    verse = "Eight Maids a-Milking";
                    break;
                case 9:
                    verse = "Nine Ladies Dancing";
                    break;
                case 10:
                    verse = "Ten Lords a-Leaping";
                    break;
                case 11:
                    verse = "Eleven Pipers Piping";
                    break;
                case 12:
                    verse = "Twelve Drummers Drumming ";
                    break;
            }
            console.log(verse);
        }
