const gravity = 0.62;

player.vy += gravity;

if (keys.left) {
  player.vx -= 0.65;
  }

  if (keys.right) {
    player.vx += 0.65;
    }

    if (keys.jump && player.grounded) {
      player.vy = -13;
        player.grounded = false;
        }