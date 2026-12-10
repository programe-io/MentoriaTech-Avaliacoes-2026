
* {
  box-sizing: border-box;
  }

  body {
    margin: 0;
      background: #fafafa;
        color: #262626;
          font-family: Arial, sans-serif;
            font-size: 14px;
            }

            button {
              cursor: pointer;
                border: none;
                  font: inherit;
                  }

                  .topbar {
                    height: 62px;
                      background: white;
                        border-bottom: 1px solid #dbdbdb;
                          display: flex;
                            align-items: center;
                              justify-content: space-around;
                                position: sticky;
                                  top: 0;
                                  }

                                  .wordmark {
                                    font-family: cursive;
                                      font-size: 32px;
                                        color: #171717;
                                          text-decoration: none;
                                          }

                                          .topbar input {
                                            background: #efefef;
                                              border: none;
                                                padding: 10px;
                                                  border-radius: 8px;
                                                  }

                                                  .topbar nav {
                                                    display: flex;
                                                      gap: 15px;
                                                      }

                                                      .topbar nav button {
                                                        font-size: 25px;
                                                          background: transparent;
                                                          }

                                                          .layout {
                                                            max-width: 935px;
                                                              margin: 40px auto;
                                                              }

                                                              .profile-card {
                                                                padding: 30px;
                                                                  background: white;
                                                                  }

                                                                  .profile-top {
                                                                    display: flex;
                                                                      gap: 60px;
                                                                        align-items: center;
                                                                        }

                                                                        .profile-avatar {
                                                                          width: 150px;
                                                                            height: 150px;
                                                                              border-radius: 50%;
                                                                                border: 1px solid #eee;
                                                                                  background: white;
                                                                                    display: grid;
                                                                                      place-items: center;
                                                                                        color: #f4adc4;
                                                                                          font-size: 95px;
                                                                                          }

                                                                                          .profile-info h1 {
                                                                                            font-size: 22px;
                                                                                              font-weight: normal;
                                                                                              }

                                                                                              .stats {
                                                                                                display: flex;
                                                                                                  gap: 30px;
                                                                                                    margin: 20px 0;
                                                                                                    }

                                                                                                    .bio p {
                                                                                                      margin: 5px 0;
                                                                                                      }

                                                                                                      .bio a {
                                                                                                        color: #355675;
                                                                                                          text-decoration: none;
                                                                                                          }

                                                                                                          .profile-buttons {
                                                                                                            margin: 25px 0 25px 210px;
                                                                                                              display: flex;
                                                                                                                gap: 10px;
                                                                                                                }

                                                                                                                .profile-buttons button {
                                                                                                                  background: #0095f6;
                                                                                                                    color: white;
                                                                                                                      padding: 9px 25px;
                                                                                                                        border-radius: 7px;
                                                                                                                          font-weight: bold;
                                                                                                                          }

                                                                                                                          .highlights {
                                                                                                                            display: flex;
                                                                                                                              gap: 35px;
                                                                                                                                padding: 10px;
                                                                                                                                }

                                                                                                                                .highlights div {
                                                                                                                                  text-align: center;
                                                                                                                                  }

                                                                                                                                  .highlights span {
                                                                                                                                    display: grid;
                                                                                                                                      place-items: center;
                                                                                                                                        width: 65px;
                                                                                                                                          height: 65px;
                                                                                                                                            border-radius: 50%;
                                                                                                                                              background: #fff0f5;
                                                                                                                                                border: 1px solid #edc6d5;
                                                                                                                                                  color: #e99bb5;
                                                                                                                                                    font-size: 30px;
                                                                                                                                                    }

                                                                                                                                                    .tabs {
                                                                                                                                                      display: flex;
                                                                                                                                                        justify-content: center;
                                                                                                                                                          gap: 60px;
                                                                                                                                                            border-top: 1px solid #dbdbdb;
                                                                                                                                                              margin-top: 20px;
                                                                                                                                                              }

                                                                                                                                                              .tab {
                                                                                                                                                                padding: 20px;
                                                                                                                                                                  background: transparent;
                                                                                                                                                                    color: #888;
                                                                                                                                                                    }

                                                                                                                                                                    .tab.active {
                                                                                                                                                                      color: #262626;
                                                                                                                                                                        border-top: 1px solid black;
                                                                                                                                                                        }

                                                                                                                                                                        .post-grid {
                                                                                                                                                                          display: grid;
                                                                                                                                                                            grid-template-columns: repeat(3, 1fr);
                                                                                                                                                                              gap: 4px;
                                                                                                                                                                              }

                                                                                                                                                                              .grid-post {
                                                                                                                                                                                aspect-ratio: 1;
                                                                                                                                                                                }

                                                                                                                                                                                .post-art {
                                                                                                                                                                                  height: 100%;
                                                                                                                                                                                    display: grid;
                                                                                                                                                                                      place-items: center;
                                                                                                                                                                                        font-size: 90px;
                                                                                                                                                                                          color: white;
                                                                                                                                                                                          }

                                                                                                                                                                                          .art-one {
                                                                                                                                                                                            background: linear-gradient(145deg, #f6c6d5, #e89bb6);
                                                                                                                                                                                            }

                                                                                                                                                                                            .art-two {
                                                                                                                                                                                              background: linear-gradient(145deg, #f3d8df, #d7a5b8);
                                                                                                                                                                                              }

                                                                                                                                                                                              .art-three {
                                                                                                                                                                                                background: linear-gradient(145deg, #d8c8df, #a99ab9);
                                                                                                                                                                                                }

                                                                                                                                                                                                .modal {
                                                                                                                                                                                                  position: fixed;
                                                                                                                                                                                                    inset: 0;
                                                                                                                                                                                                      background: #0009;
                                                                                                                                                                                                        display: grid;
                                                                                                                                                                                                          place-items: center;
                                                                                                                                                                                                          }

                                                                                                                                                                                                          .modal-card {
                                                                                                                                                                                                            background: white;
                                                                                                                                                                                                              width: 350px;
                                                                                                                                                                                                                padding: 20px;
                                                                                                                                                                                                                  border-radius: 12px;
                                                                                                                                                                                                                  }

                                                                                                                                                                                                                  .modal-head {
                                                                                                                                                                                                                    display: flex;
                                                                                                                                                                                                                      justify-content: space-between;
                                                                                                                                                                                                                      }

                                                                                                                                                                                                                      .upload-preview {
                                                                                                                                                                                                                        height: 180px;
                                                                                                                                                                                                                          display: grid;
                                                                                                                                                                                                                            place-items: center;
                                                                                                                                                                                                                              color: #f2abc3;
                                                                                                                                                                                                                                background: #fff7fa;
                                                                                                                                                                                                                                  font-size: 75px;
                                                                                                                                                                                                                                  }

                                                                                                                                                                                                                                  textarea {
                                                                                                                                                                                                                                    width: 100%;
                                                                                                                                                                                                                                      height: 80px;
                                                                                                                                                                                                                                        margin-top: 10px;
                                                                                                                                                                                                                                          padding: 10px;
                                                                                                                                                                                                                                          }

                                                                                                                                                                                                                                          #publishButton {
                                                                                                                                                                                                                                            width: 100%;
                                                                                                                                                                                                                                              padding: 10px;
                                                                                                                                                                                                                                                background: #0095f6;
                                                                                                                                                                                                                                                  color: white;
                                                                                                                                                                                                                                                    border-radius: 7px;
                                                                                                                                                                                                                                                      margin-top: 10px;
                                                                                                                                                                                                                                                      }

                                                                                                                                                                                                                                                      .hidden {
                                                                                                                                                                                                                                                        display: none !important;
                                                                                                                                                                                                                                                        }

                                                                                                                                                                                                                                                        .toast {
                                                                                                                                                                                                                                                          position: fixed;
                                                                                                                                                                                                                                                            bottom: 20px;
                                                                                                                                                                                                                                                              left: 50%;
                                                                                                                                                                                                                                                                transform: translateX(-50%);
                                                                                                                                                                                                                                                                  background: #262626;
                                                                                                                                                                                                                                                                    color: white;
                                                                                                                                                                                                                                                                      padding: 12px 20px;
                                                                                                                                                                                                                                                                        border-radius: 8px;
                                                                                                                                                                                                                                                                        }

                                                                                                                                                                                                                                                                        @media (max-width: 600px) {
                                                                                                                                                                                                                                                                          .layout {
                                                                                                                                                                                                                                                                              margin: 10px;
                                                                                                                                                                                                                                                                                }

                                                                                                                                                                                                                                                                                  .profile-top {
                                                                                                                                                                                                                                                                                      gap: 15px;
                                                                                                                                                                                                                                                                                        }

                                                                                                                                                                                                                                                                                          .profile-avatar {
                                                                                                                                                                                                                                                                                              width: 90px;
                                                                                                                                                                                                                                                                                                  height: 90px;
                                                                                                                                                                                                                                                                                                      font-size: 55px;
                                                                                                                                                                                                                                                                                                        }

                                                                                                                                                                                                                                                                                                          .stats {
                                                                                                                                                                                                                                                                                                              gap: 10px;
                                                                                                                                                                                                                                                                                                                  font-size: 11px;
                                                                                                                                                                                                                                                                                                                    }

                                                                                                                                                                                                                                                                                                                      .profile-buttons {
                                                                                                                                                                                                                                                                                                                          margin-left: 0;
                                                                                                                                                                                                                                                                                                                            }

                                                                                                                                                                                                                                                                                                                              .highlights {
                                                                                                                                                                                                                                                                                                                                  gap: 15px;
                                                                                                                                                                                                                                                                                                                                    }

                                                                                                                                                                                                                                                                                                                                      .highlights span {
                                                                                                                                                                                                                                                                                                                                          width: 55px;
                                                                                                                                                                                                                                                                                                                                              height: 55px;
                                                                                                                                                                                                                                                                                                                                                }
                                                                                                                                                                                                                                                                                                                                                }
                                                                                                                                                                                                                                                                                                                                                