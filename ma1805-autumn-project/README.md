
https://zeianneee.github.io/ma1805-code/ma1805-autumn-project

title: Catching Jerry 

theme: meme culture 


my project has been developed to run as a game that draws upon and explores multiple aspects of internet meme culture. rather than simply creating a classic cat-and-mouse chase, an idea dawned upon me spontaneously in the shower, and i decided to add my own twist to it: to make my game tom and jerry centric that also incorporates popular internet references. 

as someone who grew up with meme culture as a prominent part of my digital life, this project is a testament to that. through tying in a nostaglic childhood tv show, which is still used today as one of many meme formats, along with modern internet humour such as gta, audio/image memes and gifs, i hope the user feels as if they have been immersed into a mini archive of historic internet icons, as do i hope they enjoy challenging the game.  



index: 


i used a sans-serif font (trebuchet) to make the aesthetic more game-style like. 
- styled using css for layout, text format, link & design, etc. 

i also provided instructions on the left as the game immediately starts when 'play' is clicked, and didn't want the player to feel overwhelmed/confused when they began. 

i chose that specific image of tom chasing jerry as it perfectly encapsulated the narrative and aim of the game whilst also presenting a retro aesthetic, feeding into the show's sense of nostalgia. 

for a reason i'm unsure about, there is extra screen space where the user is able to scroll right (and partially down, etc.). this is a recurring issue for all my pages of this project. 

[additionally, on both outcome screens, the mouse may temporarily become invisible when hovering over certain areas]



sketch: 


main gameplay interface: 

when using random(windowWidth, windowHeight) for jerryX and Y values, jerry would disappear offscreen so i searched up average browser size for desktop and used estimated values that would fit inside screen based on that. ( https://effeect.com/average-browser-size/ )

to make it seem like jerry is actually escaping from the player, i deliberately selected an image of him running, then removed the background to increase the engagingness and game-like style. 

rather than having the player use separate controls (such as the arrow keys) to move tom about, i researched a method to make tom the cursor itself so that he is easier to control. 



win screen: 

to introduce the gta aspect, i found a background image of a scene from gta's gameplay to present a similar environment and a png of the 'mission passed' text pop up to recreate the experience of successfully completing a task in gta. 

in order to make the tom-win collage, i took a variety of images online and edited them using picsart to create one singular png of tom as a "gangster" to fit the gta motif. 

this song in particular is arguably the most recognisable audio of gta, and so i included it to add to the audible experience of the user rather than solely visual. 

to cut/edit audio for gta-win-sound, i used microsoft clipchamp. it converted the sound into an m4a file, so i found an external online converter to change it back to mp3. 

although snoop isn't directly linked to the gta theme, he also serves as signifier of the 'gangster' aesthetic, whilst also being a well-known meme himself. furthermore, since his dance almost perfectly syncs with the gta audio, it enhances the celebratory notion of the win screen. 



lose screen:

as foreshadowed in the index/home page, tom's 'nightmare' is illustrated by the background to be spike, the family dog who chases after tom. 

the gta motif carries on even into the lose screen, however is significantly less prominent. the 'wasted' icon is taken from when the player's character dies in the gta world, representing a similar punishing fate for tom. 

unlike the previous screen, the lose page focuses more heavily on drawing back to the overall tom and jerry concept. it also simultaneously features fragments of contemporary meme culture, represented by the gif of jerry laughing and the 'son and jerry' image. in today's online society, these would most likely be used as tiktok reaction stickers, where users can express themselves through gifs and images rather than being limited to traditional text and emojis. 

utilising the same process as the tom-win collage, for the son-jerry collage, i used a jpeg instead of a png as i didn't need a transparent background for this one. the "son" meme is a popular image reaction for when someone finds something funny/cringe, and comes with many variations, such as "sonion". therefore, i wanted to recreate the meme into my own version where jerry is teasing the user for losing, and so came up with caption 'son and jerry', which also takes the same format as other son memes. 

the laugh audio used here again signifies evidence of the prominence that meme culture had and still has on our digital lives, as i believe it is extracted audio from a short humourous clip of two women's laughter edited multiple times using a different sound effect each time. although i am uncertain, i assume this video was uploaded to vine, an app which was extremely popular in the early 2010s for uploading comedic content, such as the one described, further proving the conspicuous existence of internet meme culture for online users all around the globe.

i attempted to play two audios at once for the lose screen by delaying the second audio (i couldn't figure out the boolean), however the carhorn sound would not play unless on its own. due to the laugh audio running first in the code, it takes the output priority.



if i had more time, i would have added a function where there would be two jerrys instead of one, a 'bad' and 'good' jerry, where if you clicked the 'bad' one, you would be "rickrolled" for 3 seconds, preventing you from continuing to play and adding more diffculty to the game. 

i would have also added a 'play again' button for both outcome displays, along with background music for the main gameplay. 




media references: 

![t&j-chase](https://wallpapers.com/images/hd/funny-chase-tom-and-jerry-cartoon-gy8hw1p2klrhw0u3.jpg)

![bg](https://i.pinimg.com/736x/8e/8b/da/8e8bda176eb587bd0d63179fe17c5e5e.jpg)

![jerryrunning](https://i.pinimg.com/736x/79/6d/6b/796d6b2e88eb42f99e00ead52d8418e9.jpg)

![tomcursor](https://purepng.com/public/uploads/large/purepng.com-tom-tom-and-jerrytom-and-jerrytomjerryanimated-seriesin-1940characters-1701528659640zt1nu.png)

![gta-bg](https://images4.alphacoders.com/855/855685.jpg)

![mission-passed](https://cdn.shopify.com/s/files/1/0273/8080/9781/products/vlcsnap-2022-02-18-14h35m28s308_90d2046e-00c5-4643-aeef-fe5d7340ec09.png?v=1645195142)

![lose-bg](https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/36d86e1d-e20f-4a77-8048-99b7ab842c42/df8qy0x-9bf2ca08-9980-42b4-9874-bf9c7dce5602.jpg/v1/fill/w_1040,h_768,q_70,strp/tom_in_trouble__by_crt2mtsu1_df8qy0x-pre.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7ImhlaWdodCI6Ijw9MTI0MiIsInBhdGgiOiJcL2ZcLzM2ZDg2ZTFkLWUyMGYtNGE3Ny04MDQ4LTk5YjdhYjg0MmM0MlwvZGY4cXkweC05YmYyY2EwOC05OTgwLTQyYjQtOTg3NC1iZjljN2RjZTU2MDIuanBnIiwid2lkdGgiOiI8PTE2ODEifV1dLCJhdWQiOlsidXJuOnNlcnZpY2U6aW1hZ2Uub3BlcmF0aW9ucyJdfQ.bKvDf4aT4inzcUOPRdgBShDnAXRqcwXy32XyGjw0NSM)

[gta-win-sound](https://youtu.be/6VewzN781wQ)

[yt to mp3 converter](https://sern.info/youtu.be)

[m4a to mp3 converter](https://www.freeconvert.com/m4a-to-mp3/download)

[laugh/carhorn](https://pixabay.com/sound-effects/search/meme%20haha/)

![snoop](https://i.pinimg.com/originals/dc/2e/aa/dc2eaa6f508cccd83197f9ef927b0047.gif)

![wasted](https://pngate.com/wp-content/uploads/2025/03/gta-wasted-failed-red-text-1.png)

![tom-win](https://i.pinimg.com/originals/13/ac/2e/13ac2e3f1b5b27d3a12b29afe2f009a2.jpg)

![hat](https://t3.ftcdn.net/jpg/01/97/43/28/360_F_197432802_GCW1O2Yj9zIGefjrDQhIdJ72knuIAD8G.jpg)

![sunglasses](https://media.istockphoto.com/id/1366405543/vector/pixel-art-glasses-black-glasses-of-thug-life-isolated-on-white-background-vector-illustration.jpg?s=612x612&w=0&k=20&c=HLNHT6dFQz7Lm_inp0E2NqaEBCGfZ5cTmbbSpbwOKFc=)

![cig](https://static.vecteezy.com/system/resources/thumbnails/016/461/698/small/nicotine-smoke-weed-smoking-cigar-cigarette-marijuana-free-png.png)

![chain](https://t3.ftcdn.net/jpg/03/93/00/96/360_F_393009684_Nb1jR9QBzBmJmw0PPPduOMaJFWkRaZ2o.jpg)

![anthony mackie](https://preview.redd.it/r-thematpateffect-original-image-of-sam-wilsons-son-meme-v0-x02mcoq1pjqh1.jpeg?auto=webp&s=7a75b560cfb19cc3eb61783e222201d4d1468953)

![ears](https://i.pinimg.com/736x/c8/63/82/c863826cd56e1ade9032c79398fe2a81.jpg)

![whiskers](https://t4.ftcdn.net/jpg/06/97/50/87/360_F_697508729_xEAAmmO1Gyvaubx0mnwitI0x9eAdAtw0.jpg)

![nose](https://as2.ftcdn.net/v2/jpg/06/63/17/61/1000_F_663176164_tHv1hd7DUNd8kizPWHB10STw5F2R4HaQ.jpg)

![laughing-jerry](https://media1.tenor.com/m/fAHNlGoniFEAAAAd/tom-and-jerry-jerry.gif)



tutorial references:

[cursor](https://stackoverflow.com/questions/67310398/cursor-as-png-image)

[timer](https://www.youtube.com/watch?v=h8dHw1-WbAY)

[lastmove/millis](https://editor.p5js.org/enickles/sketches/MBgdwrdPB)

[dist](https://p5js.org/reference/p5/dist/)

[gif](https://editor.p5js.org/kjhollen/sketches/S1bVzeF8Z)

