function setup() {
    createCanvas(800, 600);
}

function draw() {
    if (mouseIsPressed===true) {
        fill (0);
} else {
    fill(188, 0, 45);
}
   noStroke();
circle(mouseX,mouseY,100  );
}